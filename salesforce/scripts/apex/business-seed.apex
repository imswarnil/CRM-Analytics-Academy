/*
 * business-seed.apex — seeds the Academy education-business model:
 * instructors, cohorts (past / present / future-dated), learner contacts,
 * enrollments, attendance, reviews and placements.
 *
 * Idempotency: only the "CRM Analytics Academy — Learners" account is guarded
 * by a SOQL check. Re-running this script ADDS another batch of children under
 * it (instructors/cohorts/etc. are not de-duplicated) — run once per reset.
 *
 * All DML is bulk; no SOQL/DML inside loops.
 */
Date today = Date.today();

// --- Learners account (guarded) ---
Account learners;
List<Account> found = [SELECT Id FROM Account WHERE Name = 'CRM Analytics Academy — Learners' LIMIT 1];
if (!found.isEmpty()) { learners = found[0]; }
else { learners = new Account(Name = 'CRM Analytics Academy — Learners'); insert learners; }

// --- Course catalog (standard Product2, Family = Academy) ---
Map<String, Id> courseByCode = new Map<String, Id>();
for (Product2 p : [SELECT Id, ProductCode FROM Product2 WHERE Family = 'Academy' AND ProductCode != null]) {
    courseByCode.put(p.ProductCode, p.Id);
}
List<Id> courseIds = new List<Id>(courseByCode.values());
Id anyCourse = courseIds.isEmpty() ? null : courseIds[0];

// --- Instructors ---
List<Academy_Instructor__c> instrs = new List<Academy_Instructor__c>{
    new Academy_Instructor__c(Name='Aisha Rahman',  Specialty__c='Data Prep',                 Email__c='aisha.rahman@example.com',   Rating__c=4.9, Status__c='Active', Sessions_Taught__c=52),
    new Academy_Instructor__c(Name='Diego Fuentes', Specialty__c='SAQL',                      Email__c='diego.fuentes@example.com',  Rating__c=4.7, Status__c='Active', Sessions_Taught__c=41),
    new Academy_Instructor__c(Name='Mei Lin',       Specialty__c='Visualization',            Email__c='mei.lin@example.com',        Rating__c=4.8, Status__c='Active', Sessions_Taught__c=60),
    new Academy_Instructor__c(Name='Samuel Okoro',  Specialty__c='Einstein Discovery',       Email__c='samuel.okoro@example.com',   Rating__c=4.6, Status__c='Active', Sessions_Taught__c=33),
    new Academy_Instructor__c(Name='Priya Nair',    Specialty__c='Interactions and Bindings',Email__c='priya.nair@example.com',     Rating__c=4.9, Status__c='Active', Sessions_Taught__c=47),
    new Academy_Instructor__c(Name='Tom Becker',    Specialty__c='Foundations',              Email__c='tom.becker@example.com',     Rating__c=4.5, Status__c='Active', Sessions_Taught__c=28)
};
insert instrs;

// --- Cohorts: 4 completed (past), 4 current, 4 future ---
String[] codes = new String[]{'ACAD-PRO-M','ACAD-PRO-Y','ACAD-SEAT','ACAD-TEAM','ACAD-PRO-M','ACAD-PRO-Y','ACAD-SEAT','ACAD-TEAM','ACAD-PRO-M','ACAD-PRO-Y','ACAD-SEAT','ACAD-TEAM'};
String[] titles = new String[]{
    'Foundations — Winter','Data Prep Intensive','Visualization Lab','SAQL Deep Dive',
    'Bindings Bootcamp','Sharing & Security','Einstein Discovery Clinic','Foundations — Spring',
    'Data Prep — Evenings','Visualization — Weekend','SAQL — Summer','Analyst Capstone'};
String[] sched = new String[]{'Weekday','Weekend','Self-paced'};
String[] deliv = new String[]{'Online','Hybrid','In-person'};
Decimal[] prices = new Decimal[]{119,490,99,990,350,250,300,119,490,99,350,1200};
Integer[] caps = new Integer[]{30,20,25,18,22,40,15,30,24,20,18,16};

List<Academy_Cohort__c> cohorts = new List<Academy_Cohort__c>();
for (Integer i = 0; i < 12; i++) {
    Date start; Date ends; String status;
    if (i < 4) {            // completed — ended in the past
        start = today.addDays(-120 + i*10); ends = start.addDays(42); status = 'Completed';
    } else if (i < 8) {     // current — running now
        start = today.addDays(-20 + (i-4)*5); ends = start.addDays(42);
        status = (start <= today) ? 'In Progress' : 'Open';
    } else {                // future — 1..6 months ahead
        start = today.addMonths(i-7).addDays(5); ends = start.addDays(42);
        status = (i == 8) ? 'Open' : 'Planned';
    }
    cohorts.add(new Academy_Cohort__c(
        Name = titles[i],
        Course__c = courseByCode.containsKey(codes[i]) ? courseByCode.get(codes[i]) : anyCourse,
        Instructor__c = instrs[Math.mod(i, instrs.size())].Id,
        Start_Date__c = start, End_Date__c = ends,
        Schedule__c = sched[Math.mod(i,3)], Delivery__c = deliv[Math.mod(i,3)],
        Capacity__c = caps[i], List_Price__c = prices[i], Status__c = status));
}
insert cohorts;

// --- Learner contacts (40) ---
String[] firsts = new String[]{'Liam','Noah','Olivia','Emma','Ava','Sophia','Jackson','Lucas','Mia','Amelia',
    'Ethan','Harper','Ella','Leo','Zoe','Ibrahim','Fatima','Chen','Yuki','Raj',
    'Ananya','Kofi','Nadia','Omar','Sara','Hana','Marco','Elena','Pavel','Ingrid',
    'Tariq','Lena','Bruno','Carmen','Ilya','Nina','Hugo','Grace','Felix','Rosa'};
String[] lasts = new String[]{'Smith','Johnson','Lee','Patel','Garcia','Nguyen','Kim','Brown','Haddad','Sato',
    'Ivanov','Rossi','Mueller','Dubois','Costa','Khan','Silva','Wang','Park','Singh',
    'Lopez','Mensah','Reyes','Farah','Ali','Tanaka','Bianchi','Novak','Jensen','Berg',
    'Haidari','Weber','Moreau','Vargas','Petrov','Larsen','Fischer','Walsh','Romano','Diaz'};
List<Contact> learnersC = new List<Contact>();
for (Integer i = 0; i < 40; i++) {
    learnersC.add(new Contact(
        FirstName = firsts[i], LastName = lasts[i],
        Email = firsts[i].toLowerCase() + '.' + lasts[i].toLowerCase() + '@example.com',
        AccountId = learners.Id));
}
insert learnersC;

// --- Enrollments (~60), respecting capacity ---
List<Academy_Enrollment__c> enrolls = new List<Academy_Enrollment__c>();
Integer ci = 0; // learner cursor
for (Integer c = 0; c < cohorts.size(); c++) {
    Academy_Cohort__c co = cohorts[c];
    Integer n = Math.min((co.Capacity__c == null ? 10 : Integer.valueOf(co.Capacity__c)) - 2, 6); // up to 6 each
    if (n < 3) { n = 3; }
    for (Integer k = 0; k < n; k++) {
        Contact lc = learnersC[Math.mod(ci, learnersC.size())]; ci++;
        String st; String pay; Integer pct; Date enrolled;
        if (co.Status__c == 'Completed') {
            st = (Math.mod(k,7)==0) ? 'Cancelled' : 'Completed'; pay = (st=='Cancelled')?'Refunded':'Paid';
            pct = (st=='Completed') ? 100 : 0; enrolled = co.Start_Date__c.addDays(-10);
        } else if (co.Status__c == 'In Progress') {
            st = 'Attending'; pay = 'Paid'; pct = 45; enrolled = co.Start_Date__c.addDays(-7);
        } else { // Open / Planned (future or open)
            st = (Math.mod(k,2)==0) ? 'Confirmed' : 'Booked';
            pay = (st=='Confirmed') ? 'Paid' : 'Pending'; pct = 0; enrolled = today.addDays(-Math.mod(k,14));
        }
        enrolls.add(new Academy_Enrollment__c(
            Cohort__c = co.Id, Contact__c = lc.Id, Status__c = st,
            Payment_Status__c = pay, Completion_Percent__c = pct,
            Amount_Paid__c = (pay=='Paid') ? co.List_Price__c : 0,
            Enrolled_Date__c = enrolled));
    }
}
insert enrolls;

// Map enrollments by cohort for attendance/reviews
Map<Id, Academy_Cohort__c> cohortById = new Map<Id, Academy_Cohort__c>(cohorts);

// --- Attendance for Completed + In Progress enrollments ---
List<Academy_Attendance__c> atts = new List<Academy_Attendance__c>();
Integer ai = 0;
for (Academy_Enrollment__c e : enrolls) {
    ai++;
    Academy_Cohort__c co = cohortById.get(e.Cohort__c);
    if (co == null) { continue; }
    if (co.Status__c != 'Completed' && co.Status__c != 'In Progress') { continue; }
    if (e.Status__c == 'Cancelled') { continue; }
    Integer sessions = (co.Status__c == 'Completed') ? 6 : 3;
    for (Integer s = 0; s < sessions; s++) {
        Date sd = co.Start_Date__c.addDays(s*7);
        if (sd > today) { continue; } // don't record future attendance
        String ast = 'Present';
        Integer r = Math.mod(s + ai, 10);
        if (r == 0) { ast = 'Absent'; } else if (r == 1) { ast = 'Late'; }
        atts.add(new Academy_Attendance__c(
            Enrollment__c = e.Id, Session_Date__c = sd, Status__c = ast,
            Minutes__c = (ast=='Absent') ? 0 : (ast=='Late' ? 75 : 90)));
    }
}
if (!atts.isEmpty()) { insert atts; }

// --- Reviews (~25) on completed cohorts ---
List<Academy_Review__c> reviews = new List<Academy_Review__c>();
String[] blurbs = new String[]{
    'Clear, practical, and well paced. The dataflow examples finally made it click.',
    'Great instructor. Loved the hands-on SAQL exercises.',
    'Very useful for my day job — the binding patterns alone were worth it.',
    'Solid foundations course. Would have liked more practice time.',
    'Einstein Discovery demystified. Highly recommend.',
    'The visualization lab was the highlight of my week.'};
Integer rc = 0;
for (Academy_Enrollment__c e : enrolls) {
    Academy_Cohort__c co = cohortById.get(e.Cohort__c);
    if (co == null || co.Status__c != 'Completed' || e.Status__c != 'Completed') { continue; }
    if (rc >= 25) { break; }
    Integer rr = Math.mod(rc, 10);
    Integer rating = (rr < 7) ? 5 : (rr < 9 ? 4 : 3);
    reviews.add(new Academy_Review__c(
        Cohort__c = co.Id, Instructor__c = co.Instructor__c, Contact__c = e.Contact__c,
        Rating__c = rating, Comments__c = blurbs[Math.mod(rc, blurbs.size())],
        Review_Date__c = co.End_Date__c.addDays(3), Published__c = true));
    rc++;
}
if (!reviews.isEmpty()) { insert reviews; }

// --- Placements (~18) for completed learners ---
String[] companies = new String[]{'Northwind Traders','Globex Analytics','Initech Data','Umbrella Insights','Soylent Corp','Hooli Cloud','Vandelay Industries','Stark Data','Wayne Analytics','Acme BI','Paper Street Co','Tyrell Labs'};
String[] roles = new String[]{'CRM Analytics Consultant','BI Analyst','Data Visualization Specialist','Salesforce Analyst','Analytics Engineer','Einstein Discovery Specialist'};
String[] srcs = new String[]{'Academy referral','Job board','Direct','Partner'};
List<Academy_Placement__c> placements = new List<Academy_Placement__c>();
Integer pc = 0;
for (Academy_Enrollment__c e : enrolls) {
    Academy_Cohort__c co = cohortById.get(e.Cohort__c);
    if (co == null || co.Status__c != 'Completed' || e.Status__c != 'Completed') { continue; }
    if (pc >= 18) { break; }
    if (Math.mod(pc,3) == 2) { pc++; continue; } // not everyone placed
    placements.add(new Academy_Placement__c(
        Contact__c = e.Contact__c,
        Company__c = companies[Math.mod(pc, companies.size())],
        Role__c = roles[Math.mod(pc, roles.size())],
        Placement_Date__c = co.End_Date__c.addDays(20 + Math.mod(pc,30)),
        Annual_Salary__c = 72000 + Math.mod(pc,8)*6000,
        Source__c = srcs[Math.mod(pc, srcs.size())],
        Verified__c = Math.mod(pc,2) == 0));
    pc++;
}
if (!placements.isEmpty()) { insert placements; }

System.debug('Seed complete: ' + instrs.size() + ' instructors, ' + cohorts.size() + ' cohorts, ' +
    learnersC.size() + ' learners, ' + enrolls.size() + ' enrollments, ' + atts.size() + ' attendance, ' +
    reviews.size() + ' reviews, ' + placements.size() + ' placements.');
