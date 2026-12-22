// Adds a coherent marketing + activity layer: campaigns of every type across
// 2023-2028, campaign members from existing (unconverted) leads/contacts,
// opportunities sourced to campaigns, and inbound/outbound call + email
// activities (the SDR -> AE motion). Additive and re-runnable (reuses campaigns).
Id me = UserInfo.getUserId();
Date today = Date.today();

List<Lead> leads = [SELECT Id FROM Lead WHERE IsConverted = false LIMIT 100];
List<Contact> contacts = [SELECT Id, AccountId FROM Contact WHERE AccountId != null LIMIT 200];
List<Opportunity> opps = [SELECT Id, AccountId FROM Opportunity ORDER BY CreatedDate DESC LIMIT 200];

// ---------- 1. Campaigns ----------
List<String> types = new List<String>{ 'Webinar','Conference','Advertisement','Email','Partners','Referral Program','Trade Show','Telemarketing' };
List<String> themes = new List<String>{ 'SAQL Masterclass','Dashboards Live','Data Prep Workshop','Einstein Discovery Demo','Partner Bootcamp','Alumni Referral','Dreamforce Booth','Cold Call Blitz' };
List<Campaign> camps = new List<Campaign>();
for (Integer y = 2023; y <= 2028; y++) {
    for (Integer k = 0; k < 5; k++) {
        Integer month = 1 + (k * 2) + Math.mod(y, 2);
        Integer idx = Math.mod(y * 5 + k, types.size());
        Date start = Date.newInstance(y, Math.min(month, 12), 1);
        Date fin = start.addDays(21);
        String status = (fin < today) ? 'Completed' : (start > today ? 'Planned' : 'In Progress');
        camps.add(new Campaign(
            Name = 'Q' + String.valueOf(1 + Math.mod(k, 4)) + ' ' + y + ' \u2014 ' + themes[idx],
            Type = types[idx], Status = status, StartDate = start, EndDate = fin,
            IsActive = (status != 'Completed'),
            BudgetedCost = 2000 + idx * 500, ActualCost = (status == 'Completed') ? (1800 + idx * 450) : null,
            ExpectedRevenue = 15000 + idx * 2500, NumberSent = 200 + idx * 120,
            Description = 'Academy go-to-market campaign (' + types[idx] + ').'));
    }
}
insert camps;

// ---------- 2. Campaign members ----------
List<CampaignMember> cms = new List<CampaignMember>();
for (Integer c = 0; c < camps.size(); c++) {
    Set<Id> used = new Set<Id>();
    Integer nLeads = 6 + Math.mod(c, 6);
    for (Integer j = 0; j < nLeads && !leads.isEmpty(); j++) {
        Id lid = leads[Math.mod(c * 7 + j * 3, leads.size())].Id;
        if (used.add(lid)) cms.add(new CampaignMember(CampaignId = camps[c].Id, LeadId = lid, Status = Math.mod(j,3)==0 ? 'Responded' : 'Sent'));
    }
    Integer nCon = 4 + Math.mod(c, 5);
    for (Integer j = 0; j < nCon && !contacts.isEmpty(); j++) {
        Id cid = contacts[Math.mod(c * 5 + j * 2, contacts.size())].Id;
        if (used.add(cid)) cms.add(new CampaignMember(CampaignId = camps[c].Id, ContactId = cid, Status = Math.mod(j,2)==0 ? 'Responded' : 'Sent'));
    }
}
insert cms;

// ---------- 3. Source opportunities to campaigns ----------
List<Opportunity> oppUpd = new List<Opportunity>();
for (Integer i = 0; i < opps.size() && i < 120; i++) {
    oppUpd.add(new Opportunity(Id = opps[i].Id, CampaignId = camps[Math.mod(i, camps.size())].Id));
}
update oppUpd;

// ---------- 4. Calls + emails (inbound/outbound) ----------
List<String> callSubs = new List<String>{ 'Discovery call','Demo booked','Follow-up call','Pricing discussion','Cold outreach call','Inbound inquiry','Renewal check-in','Qualification call' };
List<Task> acts = new List<Task>();
for (Integer i = 0; i < 500; i++) {
    Boolean onLead = Math.mod(i, 2) == 0 && !leads.isEmpty();
    Id who = onLead ? leads[Math.mod(i, leads.size())].Id : (contacts.isEmpty() ? null : contacts[Math.mod(i, contacts.size())].Id);
    Id what = (!onLead && !opps.isEmpty() && Math.mod(i, 2) == 1) ? opps[Math.mod(i, opps.size())].Id : null;
    Boolean isCall = Math.mod(i, 3) != 0;
    Boolean past = Math.mod(i, 5) != 0;
    Date actDate = past ? today.addDays(-(10 + Math.mod(i * 13, 1350))) : today.addDays(1 + Math.mod(i * 7, 45));
    String outIn = Math.mod(i, 2) == 0 ? 'Outbound' : 'Inbound';
    Task t = new Task(
        OwnerId = me, WhoId = who, WhatId = what,
        Subject = (isCall ? (outIn + ' call: ') : 'Email: ') + callSubs[Math.mod(i, callSubs.size())],
        ActivityDate = actDate,
        Status = past ? 'Completed' : (Math.mod(i, 2) == 0 ? 'Not Started' : 'In Progress'),
        Priority = Math.mod(i, 7) == 0 ? 'High' : 'Normal',
        Description = isCall ? (outIn + ' call logged by the SDR/AE team.') : 'Outreach email in the sequence.');
    if (isCall) { t.CallType = outIn; t.CallDurationInSeconds = 120 + Math.mod(i * 17, 900); }
    acts.add(t);
}
insert acts;

System.debug('campaigns: ' + camps.size() + ' | members: ' + cms.size() + ' | opps sourced: ' + oppUpd.size() + ' | activities: ' + acts.size());
