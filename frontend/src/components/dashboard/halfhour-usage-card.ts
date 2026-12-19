import { LitElement, html } from 'lit'
import { property, state } from 'lit/decorators.js'
import { addDays, format, parseISO } from 'date-fns'
import { getHalfHourlyConsumption } from '../../api'
import type { HalfHourlySlot } from '../../api'
import type { HomeAssistant, MeterSummary } from '../../types'
import { normaliseType } from '../../utils/dashboard-data'
import '../bar-chart'

import tokens from '../../styles/dashboard-tokens.css'
import shared from '../../styles/dashboard-shared.css'
import meterStyles from '../../styles/meter-detail-page.css'
import styles from '../../styles/halfhour-usage-card.css'

const isoDay = (d: Date): string => format(d, 'yyyy-MM-dd')

/**
 * One day of usage in 30-minute bars, fetched from E.ON on demand: Home
 * Assistant statistics are hourly at best, so this detail is not stored.
 */
class EonHalfhourUsageCard extends LitElement {
  static styles = [tokens, shared, meterStyles, styles]

  @property({ attribute: false }) hass!: HomeAssistant
  @property({ attribute: false }) meter: MeterSummary | null = null
  @property({ type: Number }) refreshToken = 0

  // E.ON's data lags a day or two, so yesterday is the newest likely day.
  @state() private _date = isoDay(addDays(new Date(), -1))
  @state() private _slots: HalfHourlySlot[] = []
  @state() private _loading = true
  @state() private _error = false

  private _fetchedKey = ''
  private _requestId = 0

  updated() {
    if (!this.hass || !this.meter?.serial) return
    const key = `${this.meter.serial}|${this._date}|${this.refreshToken}`
    if (key !== this._fetchedKey) {
      this._fetchedKey = key
      this._fetch(this.meter.serial)
    }
  }

  private async _fetch(serial: string) {
    this._loading = true
    this._error = false
    const id = ++this._requestId
    try {
      const resp = await getHalfHourlyConsumption(this.hass, serial, this._date)
      if (id !== this._requestId) return
      this._slots = resp.slots
    } catch {
      if (id !== this._requestId) return
      this._slots = []
      this._error = true
    }
    this._loading = false
  }

  private _shift(days: number) {
    this._date = isoDay(addDays(parseISO(this._date), days))
  }

  private _onDate(e: Event) {
    const value = (e.target as HTMLInputElement).value
    if (value) this._date = value
  }

  render() {
    const today = isoDay(new Date())
    return html`
      <div class="card chart-card">
        <div class="chart-title-row">
          <div class="chart-title">Half-hourly usage</div>
          <div class="day-nav">
            <button
              type="button"
              class="nav-btn"
              aria-label="Previous day"
              @click=${() => this._shift(-1)}
            >
              ‹
            </button>
            <input
              class="day-input"
              type="date"
              aria-label="Day"
              .value=${this._date}
              max=${today}
              @change=${this._onDate}
            />
            <button
              type="button"
              class="nav-btn"
              aria-label="Next day"
              ?disabled=${this._date >= today}
              @click=${() => this._shift(1)}
            >
              ›
            </button>
          </div>
        </div>
        ${this._renderBody()}
      </div>
    `
  }

  private _renderBody() {
    if (!this._slots.length) {
      const message = this._loading
        ? 'Loading…'
        : this._error
          ? 'Could not fetch this day from E.ON.'
          : 'E.ON has no half-hourly data for this day (recent days arrive 1–2 days late).'
      return html`<div class="placeholder">${message}</div>`
    }

    const token =
      normaliseType(this.meter?.type ?? null) === 'gas' ? '--eon-gas' : '--eon-elec'
    // Chart.js draws on a canvas, which cannot resolve CSS variables itself.
    const color = getComputedStyle(this).getPropertyValue(token).trim() || '#c4623d'
    const total = this._slots.reduce((sum, s) => sum + s.consumption, 0)
    const peak = this._slots.reduce((a, b) => (b.consumption > a.consumption ? b : a))

    return html`
      <eon-bar-chart
        .labels=${this._slots.map((s) => s.start.slice(11, 16))}
        .datasets=${[
          {
            label: 'kWh',
            data: this._slots.map((s) => s.consumption),
            backgroundColor: color,
            borderRadius: 2
          }
        ]}
        yLabel="kWh per half-hour"
        .decimals=${3}
        ?darkMode=${this.hass?.themes?.darkMode ?? false}
      ></eon-bar-chart>
      <div class="footnote faint">
        ${total.toFixed(2)} kWh across ${this._slots.length} half-hours · busiest
        ${peak.start.slice(11, 16)} (${peak.consumption.toFixed(3)} kWh). Fetched from
        E.ON when you open this day; Home Assistant itself keeps hourly totals.
      </div>
    `
  }
}

if (!customElements.get('eon-halfhour-usage-card')) {
  customElements.define('eon-halfhour-usage-card', EonHalfhourUsageCard)
}

export { EonHalfhourUsageCard }
