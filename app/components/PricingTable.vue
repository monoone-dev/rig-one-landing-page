<script setup lang="ts">
import catalog from '~/data/rig-billing.v1.json'
import type { PricingPlanId } from '~~/i18n/content/types'

const c = useContent()
const copy = computed(() => c.value.pricing)
const to = useLocalLink()
const { localeProperties } = useI18n()
const interval = ref<'month' | 'year'>('month')
const ready = ref(false)

onMounted(() => { ready.value = true })

const annual = computed(() => interval.value === 'year')
const language = computed(() => localeProperties.value.language)
const number = computed(() => new Intl.NumberFormat(language.value))
const discount = computed(() => new Intl.NumberFormat(language.value, { style: 'percent' })
  .format(-catalog.annualDiscountPercent / 100))

function formatPrice(minor: number) {
  const digits = minor % 100 ? 2 : 0
  return new Intl.NumberFormat(language.value, {
    style: 'currency',
    currency: catalog.currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(minor / 100)
}

const plans = computed(() => catalog.plans.map((plan) => {
  const price = plan.prices.find(price => price.interval === interval.value)!
  const id = plan.id as PricingPlanId
  const specs = plan.entitlements.managedServerSpecs
  const perSeat = plan.billingModel === 'per_seat'
  const isFree = id === 'free'

  return {
    id,
    family: plan.family,
    name: copy.value.plans[id],
    detail: specs
      ? fill(copy.value.specs, { cpu: number.value.format(specs.vcpu), ram: number.value.format(specs.ramGib), disk: number.value.format(specs.diskGib) })
      : fill(perSeat ? copy.value.teamLimit : copy.value.freeLimit, { seats: number.value.format(plan.maxSeats) }),
    members: specs ? copy.value.separatePlan : fill(copy.value.upTo, { seats: number.value.format(plan.maxSeats) }),
    specs,
    price: formatPrice(price.monthlyEquivalentMinor),
    unit: isFree ? '' : perSeat ? copy.value.perSeatMonth : copy.value.perServerMonth,
    annualTotal: annual.value && !isFree
      ? fill(perSeat ? copy.value.annualSeat : copy.value.annualServer, { total: formatPrice(price.amountMinor) })
      : '',
    checkout: isFree ? '' : `rigone://billing/checkout?priceKey=${encodeURIComponent(price.priceKey)}`,
  }
}))

const families = computed(() => [
  { id: 'team', title: copy.value.teamTitle, description: copy.value.teamBody, plans: plans.value.filter(plan => plan.family === 'team') },
  { id: 'managed_server', title: copy.value.serverTitle, description: copy.value.serverBody, plans: plans.value.filter(plan => plan.family === 'managed_server') },
])

const status = computed(() => annual.value ? `${copy.value.year} (${discount.value})` : copy.value.month)
</script>

<template>
  <section class="pricing" aria-labelledby="pricing-title">
    <div class="pricing__choices">
      <fieldset class="pricing__period" :disabled="!ready">
        <legend class="sr-only">{{ copy.period }}</legend>
        <label class="pricing__option">
          <input v-model="interval" class="sr-only" type="radio" name="pricing-period" value="month">
          <span>{{ copy.month }}</span>
        </label>
        <label class="pricing__option">
          <input v-model="interval" class="sr-only" type="radio" name="pricing-period" value="year">
          <span>{{ copy.year }} <b>{{ discount }}</b></span>
        </label>
      </fieldset>
      <p class="pricing__tax">{{ copy.net }}</p>
      <p class="sr-only" role="status">{{ status }}</p>
    </div>

    <div class="pricing__families">
      <section v-for="family in families" :key="family.id" class="pricing__family" :aria-labelledby="`pricing-${family.id}`">
        <header>
          <h2 :id="`pricing-${family.id}`">{{ family.title }}</h2>
          <p>{{ family.description }}</p>
        </header>
        <div class="pricing__plans" :style="{ '--plan-columns': family.plans.length }">
          <article v-for="plan in family.plans" :key="plan.id" class="pricing__plan">
            <h3 :id="`plan-${plan.id}`">{{ plan.name }}</h3>
            <div class="pricing__amount">
              <strong>{{ plan.price }}</strong>
              <span v-if="plan.unit">{{ plan.unit }}</span>
            </div>
            <p v-if="plan.annualTotal" class="pricing__annual">{{ plan.annualTotal }}</p>
            <p class="pricing__detail">{{ plan.detail }}</p>
            <UButton
              v-if="plan.checkout"
              :id="`action-${plan.id}`"
              :href="plan.checkout"
              external
              :aria-labelledby="`action-${plan.id} plan-${plan.id}`"
              aria-describedby="pricing-handoff"
              :color="plan.id === 'team' ? 'primary' : 'neutral'"
              :variant="plan.id === 'team' ? 'solid' : 'outline'"
              trailing-icon="i-lucide-arrow-up-right"
              :label="copy.openApp"
              class="pricing__action"
            />
            <UButton
              v-else
              :to="to('/download')"
              color="neutral"
              variant="outline"
              icon="i-lucide-arrow-down-to-line"
              :label="copy.download"
              class="pricing__action"
            />
          </article>
        </div>
      </section>
    </div>

    <p id="pricing-handoff" class="pricing__handoff">
      {{ copy.handoff }}
      <NuxtLink :to="to('/download')">{{ copy.download }}</NuxtLink>
    </p>

    <section class="pricing__comparison" aria-labelledby="pricing-compare">
      <SectionHead id="pricing-compare" :title="copy.compare" />
      <table aria-labelledby="pricing-compare">
        <thead>
          <tr>
            <th scope="col">{{ copy.plan }}</th>
            <th scope="col">{{ copy.members }}</th>
            <th scope="col">{{ copy.machine }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="plan in plans" :key="plan.id">
            <th scope="row">{{ plan.name }}</th>
            <td>{{ plan.members }}</td>
            <td>{{ plan.specs ? plan.detail : copy.ownMachine }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.pricing {
  &__choices {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
    margin-bottom: 32px;
  }

  &__period {
    display: inline-flex;
    flex-wrap: wrap;
    min-inline-size: 0;
    max-inline-size: 100%;
    gap: 4px;
    padding: 4px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-sunken);
  }

  &__option {
    display: flex;

    > span {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 4px 8px;
      min-height: 36px;
      padding: 6px 12px;
      border-radius: 8px;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;

      b { color: var(--accent-text); }
    }

    input:checked + span {
      background: var(--surface-raised);
      color: var(--text-primary);
      box-shadow: 0 0 0 1px var(--border), var(--shadow-sm);
    }

    input:focus-visible + span {
      outline: 2px solid var(--accent-text);
      outline-offset: 2px;
    }

    input:disabled + span { cursor: default; }
  }

  &__tax, &__handoff {
    color: var(--text-secondary);
    font-size: 14px;
  }

  &__families {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: 28px 20px;

    @media (max-width: 1151px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__family {
    display: grid;
    grid-template-rows: auto 1fr;

    header {
      margin-bottom: 14px;

      h2 {
        font-family: var(--font-mono);
        font-size: clamp(18px, 1.7vw, 22px);
        font-weight: 500;
      }

      p {
        margin-top: 5px;
        color: var(--text-secondary);
        font-size: 14px;
      }
    }
  }

  &__plans {
    display: grid;
    grid-template-columns: repeat(var(--plan-columns), minmax(0, 1fr));
    align-items: stretch;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface-raised);

    @include below(sm) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__plan {
    display: flex;
    min-width: 0;
    flex-direction: column;
    padding: 18px;

    h3 {
      font-size: 16px;
      font-weight: 650;
    }

    & + & { border-inline-start: 1px solid var(--border-subtle); }

    @include below(sm) {
      padding: 16px;

      & + & {
        border-block-start: 1px solid var(--border-subtle);
        border-inline-start: 0;
      }
    }
  }

  &__amount {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 7px;
    margin-top: 9px;
    color: var(--text-secondary);
    font-size: 13px;

    strong {
      font-family: var(--font-mono);
      font-size: clamp(25px, 2.4vw, 33px);
      font-weight: 500;
      letter-spacing: -0.06em;
      line-height: 1.25;
    }
  }

  &__annual {
    margin-top: 5px;
    color: var(--text-secondary);
    font-size: 13px;
  }

  &__detail {
    flex-grow: 1;
    margin: 12px 0 14px;
    color: var(--text-secondary);
    font-size: 14px;
  }

  &__action {
    align-self: flex-start;
    min-height: 36px;
    white-space: normal;
    text-align: start;

    @include coarse-pointer { min-height: 44px; }
  }

  &__handoff {
    max-width: 76ch;
    margin-top: 16px;

    a {
      color: var(--accent-text);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  &__comparison {
    padding: 52px 0;

    :deep(.section-head) { margin-bottom: 16px; }
  }

  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    text-align: start;
    font-size: 14px;

    th, td {
      padding: 12px 12px 12px 0;
      border-bottom: 1px solid var(--border);
      text-align: start;
      vertical-align: top;
    }

    th { font-weight: 600; }
    td { color: var(--text-secondary); }

    thead th:last-child { width: 42%; }

    @include below(sm) {
      th, td { padding-inline-end: 8px; }
    }
  }
}
</style>
