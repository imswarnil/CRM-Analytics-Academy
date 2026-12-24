<script setup lang="ts">
import { SALARIES, SALARY_SOURCE } from '~/data/salaries'

// What the skill pays: the survey's medians, by country and level, for the two
// roles closest to this course. Numbers are formatted in the reader's locale;
// a missing cell is a dash, never an estimate (see app/data/salaries.ts).
const { t, locale } = useI18n()
type Role = keyof typeof SALARIES
const role = ref<Role>('developer')
const roles: { id: Role, icon: string }[] = [
  { id: 'developer', icon: 'i-lucide-code-xml' },
  { id: 'analyst', icon: 'i-lucide-chart-pie' }
]
const levels = ['junior', 'mid', 'senior'] as const
const countryName = (code: string) => {
  try {
    return new Intl.DisplayNames([locale.value], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}
const flag = (code: string) => String.fromCodePoint(...[...code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65))
const money = (n: number | null, currency: string) => n == null
  ? '—'
  : new Intl.NumberFormat(locale.value, { style: 'currency', currency, notation: 'compact', maximumFractionDigits: 1 }).format(n)
const rows = computed(() => SALARIES[role.value].map((r) => {
  const top = r.senior ?? r.mid ?? r.junior ?? 1
  return { ...r, name: countryName(r.country), flag: flag(r.country), cells: levels.map(l => ({ level: l, value: r[l], pct: r[l] ? Math.round((r[l]! / top) * 100) : 0 })) }
}))
const tones = { junior: 'var(--sky)', mid: 'var(--signal)', senior: 'var(--violet)' }
</script>

<template>
  <section class="border-y border-(--line) bg-(--card)">
    <div class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div class="reveal flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('home.salary.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('home.salary.title') }}
          </h2>
          <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
            {{ t('home.salary.lead') }}
          </p>
        </div>
        <div
          class="inline-flex rounded-full border border-(--line) bg-(--paper) p-1"
          role="radiogroup"
          :aria-label="t('home.salary.roleLabel')"
        >
          <button
            v-for="r in roles"
            :key="r.id"
            type="button"
            role="radio"
            :aria-checked="role === r.id"
            class="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors"
            :class="role === r.id ? 'bg-(--signal) text-white' : 'text-(--ink2) hover:text-(--ink)'"
            @click="role = r.id"
          >
            <UIcon
              :name="r.icon"
              class="size-4"
            />{{ t(`home.salary.role.${r.id}`) }}
          </button>
        </div>
      </div>

      <div class="reveal mt-8 overflow-x-auto rounded-2xl border border-(--line)">
        <table class="w-full min-w-[36rem] text-left text-sm">
          <thead class="bg-(--paper) text-xs font-bold uppercase tracking-[.08em] text-(--label)">
            <tr>
              <th class="px-4 py-3">
                {{ t('home.salary.country') }}
              </th>
              <th
                v-for="l in levels"
                :key="l"
                class="px-4 py-3"
              >
                <span class="inline-flex items-center gap-1.5"><span
                  class="size-2 rounded-full"
                  :style="{ background: tones[l] }"
                />{{ t(`home.salary.level.${l}`) }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="r in rows"
              :key="r.country"
              class="border-t border-(--line)"
            >
              <th class="px-4 py-3 font-semibold whitespace-nowrap text-(--ink)">
                <span
                  class="me-2"
                  aria-hidden="true"
                >{{ r.flag }}</span>{{ r.name }}
                <span class="ms-1 text-xs font-medium text-(--ink2)">{{ r.currency }}</span>
              </th>
              <td
                v-for="c in r.cells"
                :key="c.level"
                class="px-4 py-3"
              >
                <span
                  class="block font-bold tabular-nums"
                  :class="c.value == null ? 'text-(--x)' : 'text-(--ink)'"
                >{{ money(c.value, r.currency) }}</span>
                <span class="mt-1 block h-1.5 rounded-full bg-(--paper2)">
                  <span
                    class="block h-full rounded-full transition-[width] duration-500"
                    :style="{ width: `${c.pct}%`, background: tones[c.level] }"
                  />
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-4 max-w-3xl text-sm text-(--ink2)">
        {{ t('home.salary.note', { n: SALARY_SOURCE.respondents.toLocaleString(locale) }) }}
        <a
          :href="SALARY_SOURCE[role]"
          target="_blank"
          rel="noopener nofollow"
          class="font-semibold text-(--signal) hover:underline"
        >{{ t('home.salary.source') }}</a>
      </p>
    </div>
  </section>
</template>
