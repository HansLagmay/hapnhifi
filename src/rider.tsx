import { useState } from 'react'
import { Badge, Button, DeviceFrame, Field, HapnLogo, Icon, MiniMap, Pill, Section, Stat, AccordionRow } from './components/ui'

type RiderScreen = 'login' | 'register' | 'eligibility' | 'license' | 'vehicle' | 'received' | 'jobs' | 'job-map' | 'collect' | 'trip' | 'complete' | 'earnings' | 'history' | 'profile'

function RiderTopNav({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="top-nav rider-nav">
      <button type="button" onClick={() => go('login')}><Icon name="home" className="icon" /></button>
      <button type="button" onClick={() => go('jobs')}><Icon name="search" className="icon" /></button>
      <button type="button" onClick={() => go('earnings')}><Icon name="calendar" className="icon" /></button>
      <button type="button" onClick={() => go('history')}><Icon name="bell" className="icon" /></button>
      <button type="button" onClick={() => go('profile')}><Icon name="profile" className="icon" /></button>
    </div>
  )
}

function LoginScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-login">
      <div className="hero-panel rider-red">
        <HapnLogo size={62} />
        <h2>Welcome back, rider</h2>
        <p>Sign in to start accepting jobs in Davao.</p>
        <Button onClick={() => go('register')}>Get started</Button>
      </div>
      <div className="glass-panel login-card rider-card">
        <Field label="email" placeholder="Email" value="hannah@email.com" />
        <Field label="password" placeholder="Password" value="••••••••" />
        <Button onClick={() => go('jobs')}>Log in</Button>
        <Button variant="ghost" onClick={() => go('register')}>Register here</Button>
      </div>
    </div>
  )
}

function RegisterScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen form-screen">
      <div className="screen-head"><button type="button" onClick={() => go('login')}><Icon name="back" className="icon" /></button><span>Need help?</span></div>
      <HapnLogo size={40} />
      <h2>New rider registration</h2>
      <p className="subtle">Tell us about yourself.</p>
      <Field label="First name" value="Hannah" />
      <Field label="Last name" value="Reyes" />
      <Field label="Mobile number" value="+63 917 555 0103" />
      <Field label="City" value="Davao" />
      <Field label="Referral code" placeholder="Optional" />
      <label className="check-row"><input type="checkbox" defaultChecked /> I agree to the Terms and Privacy Policy</label>
      <Button onClick={() => go('eligibility')}>Continue</Button>
    </div>
  )
}

function EligibilityScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-flow">
      <div className="step-head">1 of 4</div>
      <h2>Before we proceed... Are you eligible to apply?</h2>
      <div className="checklist">
        {['At least 18 years old', 'Have a valid government-issued ID', 'Have an updated NBI or Police Clearance', 'Reside within service area (Davao region)'].map((item, index) => (
          <div className="check-item" key={item}><span>{index + 1}</span>{item}</div>
        ))}
      </div>
      <div className="row gap"><Button variant="secondary">No</Button><Button onClick={() => go('license')}>Yes</Button></div>
    </div>
  )
}

function LicenseScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-flow">
      <div className="step-head">2 of 4</div>
      <h2>Do you have a Professional Driver's License?</h2>
      <p className="subtle">Restriction codes 1, 2, or any motor-cable code accepted.</p>
      <div className="license-box"><Icon name="edit" className="icon" /><strong>You'll be asked to upload it later</strong><p>Front and back, clear photos. Must not be expired.</p></div>
      <div className="row gap"><Button variant="secondary">No</Button><Button onClick={() => go('vehicle')}>Yes</Button></div>
    </div>
  )
}

function VehicleScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-flow">
      <div className="step-head">3 of 4</div>
      <h2>Do you meet the Vehicle Requirements?</h2>
      <div className="checklist">
        <div className="check-item"><span>1</span>OR/CR or Sales Invoice and Delivery Receipt</div>
        <div className="check-item"><span>2</span>If you're not the registered owner, provide authorization and insurance</div>
        <div className="check-item"><span>3</span>Vehicle insurance (CTPL minimum)</div>
      </div>
      <div className="row gap"><Button variant="secondary">No</Button><Button onClick={() => go('received')}>Yes</Button></div>
    </div>
  )
}

function ReceivedScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-received">
      <div className="received-icon"><Icon name="check" className="icon big" /></div>
      <div className="step-head">4 of 4 · submitted</div>
      <h2>Application received</h2>
      <p>We'll review your details and documents within 2-3 business days. You'll get an SMS once approved.</p>
      <Section title="What's next">
        <ol className="number-list">
          <li>Document verification</li>
          <li>Background check</li>
          <li>Onboarding session</li>
          <li>Start riding</li>
        </ol>
      </Section>
      <Button onClick={() => go('jobs')}>Back to home</Button>
    </div>
  )
}

function JobsScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-jobs">
      <RiderTopNav go={go} />
      <HapnLogo size={28} />
      <h2>Available jobs</h2>
      <p className="subtle">Live deliveries near you. Tap any distance, then the shown up-front. Tap any order to see details.</p>
      <div className="jobs-stats">Online · 4 jobs in your radius <Badge tone="green">3 km radius</Badge></div>
      <Section title="Showing 4 of 18 jobs" action={<button type="button" className="linkish">Sort</button>}>
        <div className="job-list">
          <div className="job-row active" onClick={() => go('job-map')} role="button" tabIndex={0}>
            <div><strong>#HP-2104 · 8 min</strong><p>Cocutie · SM Lanang · Buhangin · 1.4 km</p></div>
            <div className="job-pay"><strong>₱62</strong><span>+ ₱20</span></div>
          </div>
          <div className="job-row"><div><strong>#HP-2103 · 12 min</strong><p>MOA Cafe · Abreeza · 2.8 km</p></div><div className="job-pay"><strong>₱85</strong><span>+ ₱10</span></div></div>
          <div className="job-row"><div><strong>#HP-2099 · 14 min</strong><p>Roji Roji · Lanang · 3.2 km</p></div><div className="job-pay"><strong>₱95</strong></div></div>
          <div className="job-row"><div><strong>#HP-2095 · 18 min</strong><p>Manilow · Bajada · 4.0 km</p></div><div className="job-pay"><strong>₱120</strong><span>+ ₱30</span></div></div>
        </div>
      </Section>
    </div>
  )
}

function JobMapScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-map">
      <div className="map-header">
        <div className="map-card">
          <strong>New Food Delivery</strong>
          <p>&Matcha — Three Yards</p>
        </div>
        <div className="eta">3 min</div>
      </div>
      <MiniMap variant="rider" />
      <div className="bottom-sheet rider-sheet">
        <div className="sheet-summary">
          <strong>Guaranteed Amount: ₱130.00</strong>
          <span>Total Time: 10 min</span>
        </div>
        <div className="row gap"><Button variant="secondary">Decline</Button><Button onClick={() => go('collect')}>Accept</Button></div>
      </div>
    </div>
  )
}

function CollectScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-collect">
      <div className="job-brief">
        <strong>Check Order &Matcha — Three Yards</strong>
        <p>Three Yards, C. Cueva St., Sta. Monica, Davao City, 8000 Davao del Sur</p>
      </div>
      <Section title="Order No. 261">
        <div className="line-item"><span>1. Uji Matcha "No.2"</span><Icon name="check" className="icon tiny" /></div>
        <div className="line-item"><span>2. Matcha Crepe (1 slice)</span><Icon name="check" className="icon tiny" /></div>
      </Section>
      <Button onClick={() => go('trip')}>Order Collected</Button>
    </div>
  )
}

function TripScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-trip">
      <div className="route-banner">Go Straight · 97 m</div>
      <MiniMap variant="rider" />
      <div className="bottom-sheet trip-sheet">
        <div className="sheet-grip" />
        <h3>Arrive in 1 min</h3>
        <p>150 m · 3:55pm</p>
        <Button variant="secondary" onClick={() => go('complete')}>Cancel</Button>
      </div>
    </div>
  )
}

function CompleteScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-complete">
      <div className="success-mark"><Icon name="check" className="icon big" /></div>
      <h2>Trip complete</h2>
      <p>Delivered to Hannah</p>
      <Section title="You earned">
        <div className="earn-box">
          <div><span>Base fare</span><strong>₱62.00</strong></div>
          <div><span>Distance bonus</span><strong>₱8.00</strong></div>
          <div><span>Customer tip</span><strong>₱20.00</strong></div>
          <div className="total"><span>You earned</span><strong>₱102.40</strong></div>
        </div>
      </Section>
      <Button onClick={() => go('earnings')}>Find next job</Button>
    </div>
  )
}

function EarningsScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-earnings">
      <RiderTopNav go={go} />
      <HapnLogo size={28} />
      <h2>Earnings</h2>
      <p className="subtle">Today's take-home, weekly trend, and a breakdown by trip. Tap a section to see details.</p>
      <div className="earnings-card">
        <div className="row between"><strong>Today · Mar 15</strong><span>4 trips</span></div>
        <div className="big-money">₱1,284.50</div>
        <div className="bar-chart rider"><span style={{ height: '45%' }} /><span style={{ height: '60%' }} /><span style={{ height: '58%' }} /><span style={{ height: '73%' }} /><span style={{ height: '66%' }} /><span style={{ height: '90%' }} /><span style={{ height: '52%' }} /></div>
      </div>
      <Section title="Today's breakdown">
        <div className="compact-list">
          <div className="compact-row"><span>Base fares</span><strong>₱840.00</strong></div>
          <div className="compact-row"><span>Tips</span><strong>₱310.00</strong></div>
          <div className="compact-row"><span>Distance bonus</span><strong>₱120.00</strong></div>
        </div>
      </Section>
      <Button onClick={() => go('history')}>Find next job</Button>
    </div>
  )
}

function HistoryScreen({ go }: { go: (screen: RiderScreen) => void }) {
  return (
    <div className="screen rider-history">
      <RiderTopNav go={go} />
      <HapnLogo size={28} />
      <h2>Delivery history</h2>
      <p className="subtle">Every job you have taken. Tap any order to see itemized receipt, rider notes, and re-order.</p>
      <div className="chips"><Pill active>All</Pill><Pill>Delivered</Pill><Pill>In transit</Pill><Pill>Cancelled</Pill></div>
      <div className="history-list rider-history-list">
        {[['#HP-2104', 'Cocutie → Buhangin', 'Today · 11:24 · 1.4 km', '₱82', 'In transit'], ['#HP-2099', 'Roji Roji → Lanang', 'Today · 10:02 · 3.2 km', '₱95', 'Delivered'], ['#HP-2087', 'MOA Cafe → Matina', 'Today · 09:13 · 2.3 km', '₱85', 'Delivered'], ['#HP-2061', 'Manilow → Bangkal', 'Yesterday · 5 items', '₱150', 'Cancelled']].map(([id, route, meta, price, state]) => (
          <div className="history-row" key={id}>
            <div>
              <strong>{id}</strong>
              <span>{route}</span>
              <p>{meta}</p>
            </div>
            <div className="row-end"><Badge tone={state === 'Delivered' ? 'green' : state === 'Cancelled' ? 'amber' : 'red'}>{state}</Badge><strong>{price}</strong></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProfileScreen({ go }: { go: (screen: RiderScreen) => void }) {
  const [open, setOpen] = useState<'vehicle' | 'documents' | 'bank' | 'support' | null>('vehicle')
  return (
    <div className="screen rider-profile-screen">
      <RiderTopNav go={go} />
      <HapnLogo size={28} />
      <h2>Rider Profile</h2>
      <p className="subtle">Your status, vehicle, documents, and settings. Tap any row to expand.</p>
      <div className="profile-card rider-profile">
        <div className="profile-avatar rider">E</div>
        <div>
          <strong>Eric Tagle</strong>
          <p>Rider ID · TS-201-0142</p>
          <Badge tone="amber">4.92 · Top rider this month</Badge>
        </div>
      </div>
      <div className="stats-grid rider">
        <Stat label="Trips" value="284" />
        <Stat label="On-time" value="98%" hint="+2 pts" />
        <Stat label="Rating" value="4.92" />
      </div>
      <Section title="Account" subtitle="Tap a section to see details">
        <AccordionRow title="Vehicle" subtitle="Honda Click 125 · ABC 1234" open={open === 'vehicle'} onClick={() => setOpen(open === 'vehicle' ? null : 'vehicle')}>
          <div className="accordion-list">Insurance: Active · expires Jul 2026<br />OR/CR: Verified</div>
        </AccordionRow>
        <AccordionRow title="Documents" subtitle="Driver's license · NBI · Selfie verified" open={open === 'documents'} onClick={() => setOpen(open === 'documents' ? null : 'documents')} />
        <AccordionRow title="Bank & cashout" subtitle="GCash linked · 0142" open={open === 'bank'} onClick={() => setOpen(open === 'bank' ? null : 'bank')} />
        <AccordionRow title="Support" subtitle="24/7 rider hotline" open={open === 'support'} onClick={() => setOpen(open === 'support' ? null : 'support')} />
      </Section>
    </div>
  )
}

export function RiderApp() {
  const [screen, setScreen] = useState<RiderScreen>('login')
  return (
    <DeviceFrame theme="rider" className="app-rider">
      {screen === 'login' && <LoginScreen go={setScreen} />}
      {screen === 'register' && <RegisterScreen go={setScreen} />}
      {screen === 'eligibility' && <EligibilityScreen go={setScreen} />}
      {screen === 'license' && <LicenseScreen go={setScreen} />}
      {screen === 'vehicle' && <VehicleScreen go={setScreen} />}
      {screen === 'received' && <ReceivedScreen go={setScreen} />}
      {screen === 'jobs' && <JobsScreen go={setScreen} />}
      {screen === 'job-map' && <JobMapScreen go={setScreen} />}
      {screen === 'collect' && <CollectScreen go={setScreen} />}
      {screen === 'trip' && <TripScreen go={setScreen} />}
      {screen === 'complete' && <CompleteScreen go={setScreen} />}
      {screen === 'earnings' && <EarningsScreen go={setScreen} />}
      {screen === 'history' && <HistoryScreen go={setScreen} />}
      {screen === 'profile' && <ProfileScreen go={setScreen} />}
    </DeviceFrame>
  )
}
