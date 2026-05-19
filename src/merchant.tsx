import { useState } from 'react'
import { Badge, Button, DeviceFrame, Field, HapnLogo, Icon, Pill, Section, Stat, AccordionRow } from './components/ui'

type MerchantScreen = 'dashboard' | 'order' | 'menu' | 'add-product' | 'statistics' | 'reviews' | 'promotions' | 'settings'

function MerchantTopNav({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="top-nav merchant-nav">
      <button type="button" onClick={() => go('dashboard')}><Icon name="home" className="icon" /></button>
      <button type="button" onClick={() => go('menu')}><Icon name="profile" className="icon" /></button>
      <button type="button" onClick={() => go('statistics')}><Icon name="calendar" className="icon" /></button>
      <button type="button" onClick={() => go('reviews')}><Icon name="bell" className="icon" /></button>
      <button type="button" onClick={() => go('settings')}><Icon name="menu" className="icon" /></button>
    </div>
  )
}

function MerchantDashboard({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Orders</h2>
          <p>cocutie · 12 active · ₱275 today</p>
        </div>
      </div>
      <div className="chips"><Pill active>Filters 2</Pill><Pill>Sort: Newest</Pill><Pill>New</Pill><Pill>Preparing</Pill></div>
      <Section title="Active orders" action={<button type="button" className="linkish">Clear all</button>}>
        <div className="orders-list">
          <div className="order-item active" onClick={() => go('order')} role="button" tabIndex={0}>
            <div>
              <strong>#261 · 2 min ago</strong>
              <p>Matsuoka Rin · 3 items</p>
            </div>
            <Badge tone="red">New</Badge>
          </div>
          <div className="order-item"><div><strong>#260 · 11 min ago</strong><p>Carlos D. · 2 items</p></div><Badge tone="amber">Preparing</Badge></div>
          <div className="order-item"><div><strong>#259 · 14 min ago</strong><p>Liza M. · 4 items</p></div><Badge tone="green">Ready</Badge></div>
          <div className="order-item"><div><strong>#258 · 22 min ago</strong><p>Joaquin R. · 1 item</p></div><Badge tone="neutral">Picked up</Badge></div>
        </div>
      </Section>
      <Button variant="secondary" onClick={() => go('statistics')}>View statistics</Button>
    </div>
  )
}

function MerchantOrder({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen order-detail">
      <MerchantTopNav go={go} />
      <button type="button" className="back-mini" onClick={() => go('dashboard')}><Icon name="back" className="icon" /></button>
      <div className="order-banner">
        <div className="shop-chip">Hannah Reyes</div>
        <div>
          <strong>Order #HP-2104</strong>
          <p>Preparing · 3 items · Paid · ₱401.25</p>
        </div>
      </div>
      <Section title="Items">
        <div className="line-item"><span>2x Minibites</span><strong>₱200</strong></div>
        <div className="line-item"><span>1x Wintermelon Milktea</span><strong>₱85</strong></div>
        <div className="line-item"><span>1x Buchi (8 pcs)</span><strong>₱120</strong></div>
      </Section>
      <Section title="Customer note">
        <div className="note-box">"I'd wait by the gate. Thank you po!"</div>
      </Section>
      <Button onClick={() => go('menu')}>Order Collected</Button>
    </div>
  )
}

function MerchantMenu({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen menu-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Menu</h2>
          <p>Manage your products, toggle availability, and price or stock at a glance.</p>
        </div>
      </div>
      <div className="search-bar slim"><Icon name="search" className="icon tiny" /> Search menu...</div>
      <div className="chips"><Pill active>Filters 3</Pill><Pill>Sort: Newest</Pill><Pill>New</Pill><Pill>Preparing</Pill></div>
      <div className="menu-manage-list">
        {['Minibites', 'Wintermelon Milktea', 'Buchi (8 pcs)', 'Iced Americano', 'Sisig Rice Bowl', 'Mango Graham'].map((item, index) => (
          <div className="menu-manage-row" key={item}>
            <div className="mini-photo photo-1" />
            <div>
              <strong>{item}</strong>
              <p>{index % 2 === 0 ? 'In stock' : 'Low stock'} · ₱{[100, 85, 120, 120, 210, 140][index]}.00</p>
            </div>
            <div className="row-end"><Icon name="edit" className="icon tiny" /><Icon name="trash" className="icon tiny" /></div>
          </div>
        ))}
      </div>
      <Button onClick={() => go('add-product')}>+ Add Product</Button>
    </div>
  )
}

function MerchantAddProduct({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen add-product-screen">
      <MerchantTopNav go={go} />
      <button type="button" className="back-mini" onClick={() => go('menu')}><Icon name="back" className="icon" /></button>
      <h2>Add product</h2>
      <div className="upload-box"><Icon name="edit" className="icon" /> Add photo · 1:1 recommended</div>
      <Field label="Product name" placeholder="e.g. Wintermelon Milktea" value="Wintermelon Milktea" />
      <Field label="Category" placeholder="Drinks" value="Drinks" />
      <Field label="Price (₱)" placeholder="85" value="85" />
      <label className="field"><span>Description</span><textarea defaultValue="Brownd black tea with wintermelon syrup, fresh milk" /></label>
      <Section title="Advanced">
        <div className="chips wrap"><Pill active>Regular</Pill><Pill>Large</Pill><Pill>+P15</Pill><Pill>25%</Pill><Pill>50%</Pill><Pill>100%</Pill></div>
      </Section>
      <div className="row gap"><Button variant="secondary">Save draft</Button><Button onClick={() => go('statistics')}>Publish</Button></div>
    </div>
  )
}

function MerchantStatistics({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen stats-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Statistics</h2>
          <p>Track sales, orders, and average rating across the shop.</p>
        </div>
      </div>
      <div className="stats-grid four">
        <Stat label="Today" value="₱1,275" />
        <Stat label="This week" value="₱8,420" />
        <Stat label="Orders" value="42" />
        <Stat label="Avg. rating" value="4.9" />
      </div>
      <Section title="Sales · last 7 days">
        <div className="bar-chart">
          {[42, 58, 74, 63, 82, 91, 51].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
        </div>
      </Section>
      <Section title="Top items">
        <div className="compact-list">
          <div className="compact-row"><span>Minibites</span><strong>₱2,400</strong></div>
          <div className="compact-row"><span>Party box</span><strong>₱3,000</strong></div>
          <div className="compact-row"><span>Jam cookies</span><strong>₱1,800</strong></div>
        </div>
      </Section>
    </div>
  )
}

function MerchantReviews({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen reviews-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Reviews</h2>
          <p>Customer feedback for Rappler. Reply to build trust and turn complaints into wins.</p>
        </div>
      </div>
      <div className="review-summary"><strong>4.7</strong><span>284 reviews</span></div>
      <div className="review-list">
        {['Hannah Reyes', 'Marco V.', 'Janelle G.', 'Anonymous'].map((name, index) => (
          <div className="review-card" key={name}>
            <div className="row between"><strong>{name}</strong><Badge tone="amber">{[5, 4, 5, 3][index]}★</Badge></div>
            <p>{index === 0 ? 'Cocutie is super crispy and milktea perfectly balanced.' : index === 1 ? 'Good food, but the order took 25 min during lunch rush.' : index === 2 ? "Cocutie's minibites are the best in Davao. Hands down." : 'Wrong sugar level on milktea. Otherwise food is fine.'}</p>
            <button type="button" className="linkish">Reply</button>
          </div>
        ))}
      </div>
    </div>
  )
}

function MerchantPromotions({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen promos-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Promotions</h2>
          <p>Run flash sales, vouchers, and bundles to boost orders.</p>
        </div>
      </div>
      <div className="promo-stats">
        <Stat label="Active" value="2" />
        <Stat label="Redemptions this week" value="148" />
        <Stat label="Revenue lift" value="+18%" />
      </div>
      <Section title="Active campaigns" action={<button type="button" className="linkish">+ Create</button>}>
        <div className="campaign-card live"><strong>Friday Flash · 15% off all milktea</strong><p>Ends 11:59 PM</p></div>
        <div className="campaign-card"><strong>Buy 2 Buchi, get 1 free</strong><p>Valid until Sunday</p></div>
      </Section>
      <Section title="Drafts & scheduled">
        <AccordionRow title="Easter weekend bundle" subtitle="Scheduled · Starts tomorrow" />
        <AccordionRow title="New customer voucher (₱50 off)" subtitle="Draft · Edit before publish" />
        <AccordionRow title="Loyalty: 5th order free drink" subtitle="Draft" />
      </Section>
    </div>
  )
}

function MerchantSettings({ go }: { go: (screen: MerchantScreen) => void }) {
  return (
    <div className="screen merchant-screen settings-screen">
      <MerchantTopNav go={go} />
      <div className="merchant-header">
        <HapnLogo size={34} />
        <div>
          <h2>Shop settings</h2>
          <p>Hours, location, payments, and fulfillment.</p>
        </div>
      </div>
      <div className="profile-card merchant-profile">
        <div className="profile-avatar merchant">C</div>
        <div>
          <strong>cocutie</strong>
          <p>SM Lanang · Open until 10PM</p>
        </div>
        <Icon name="edit" className="icon tiny" />
      </div>
      <Section title="Operations">
        <AccordionRow title="Business hours" subtitle="Mon-Fri 8:00 AM - 10:00 PM" />
        <AccordionRow title="Location & service area" subtitle="SM Lanang · 3.2 km radius" />
        <AccordionRow title="Fulfillment" subtitle="Delivery · Pickup · Dine in" />
        <AccordionRow title="Prep time" subtitle="2-15 min" />
        <AccordionRow title="Auto-accept orders" subtitle="On" />
      </Section>
    </div>
  )
}

export function MerchantApp() {
  const [screen, setScreen] = useState<MerchantScreen>('dashboard')
  return (
    <DeviceFrame theme="merchant" className="app-merchant">
      {screen === 'dashboard' && <MerchantDashboard go={setScreen} />}
      {screen === 'order' && <MerchantOrder go={setScreen} />}
      {screen === 'menu' && <MerchantMenu go={setScreen} />}
      {screen === 'add-product' && <MerchantAddProduct go={setScreen} />}
      {screen === 'statistics' && <MerchantStatistics go={setScreen} />}
      {screen === 'reviews' && <MerchantReviews go={setScreen} />}
      {screen === 'promotions' && <MerchantPromotions go={setScreen} />}
      {screen === 'settings' && <MerchantSettings go={setScreen} />}
    </DeviceFrame>
  )
}
