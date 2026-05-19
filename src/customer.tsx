import { useState } from 'react'
import { Badge, Button, DeviceFrame, Field, HapnLogo, Icon, MiniMap, Pill, Section, AccordionRow } from './components/ui'

type CustomerScreen = 'onboard' | 'login' | 'signup' | 'home' | 'search' | 'shop-detail' | 'cart' | 'pre-order' | 'out-for-delivery' | 'pickup' | 'order-history' | 'notifications' | 'profile'

function OnboardScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-onboard">
      <div className="hero-panel customer-red">
        <HapnLogo size={62} />
        <h1>Hap'n</h1>
        <p>Davao's local marketplace — food, drinks, events, all in one tap</p>
      </div>
      <div className="onboard-actions">
        <div className="onboard-item"><Icon name="search" className="icon" /><strong>Order from local shops</strong></div>
        <div className="onboard-item"><Icon name="truck" className="icon" /><strong>Real-time delivery</strong></div>
        <div className="onboard-item"><Icon name="calendar" className="icon" /><strong>Pre-order & schedule</strong></div>
      </div>
      <div className="dots"><span className="dot active" /><span className="dot" /><span className="dot" /></div>
      <Button onClick={() => go('login')}>Got started</Button>
    </div>
  )
}

function LoginScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-login">
      <div className="hero-panel customer-red">
        <HapnLogo size={48} />
        <h2>Welcome back</h2>
        <p>Sign in to start ordering from Davao's best local shops.</p>
      </div>
      <div className="glass-panel login-card">
        <Field label="Email" placeholder="Email" value="hannah@email.com" />
        <Field label="Password" placeholder="Password" value="••••••••" />
        <Button onClick={() => go('home')}>Log in</Button>
        <p className="subtle-link">Forgot password?</p>
        <Button variant="secondary" onClick={() => go('signup')}>Create account</Button>
        <div className="divider">Or</div>
        <Button variant="ghost"><Icon name="bell" /> Continue with Facebook</Button>
        <Button variant="ghost">G Continue with Google</Button>
      </div>
    </div>
  )
}

function SignupScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen form-screen">
      <div className="screen-head"><button type="button" onClick={() => go('login')}><Icon name="back" className="icon" /></button><span>Need help?</span></div>
      <HapnLogo size={40} />
      <h2>Create account</h2>
      <p className="subtle">Sign up to start ordering. Fresh deliveries, real savings.</p>
      <Field label="Full name" value="Hannah Reyes" />
      <Field label="Email" value="hannah@email.com" />
      <Field label="Mobile" value="+63 917 555 0103" />
      <Field label="Password" value="••••••••" />
      <label className="check-row"><input type="checkbox" defaultChecked /> I agree to the Terms and Privacy Policy</label>
      <Button onClick={() => go('home')}>Create account</Button>
      <p className="subtle-link">Already a member? <button type="button" onClick={() => go('login')}>Log in</button></p>
    </div>
  )
}

function HomeScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-home">
      <div className="navbar"><div className="navbar-top"><HapnLogo size={28} /><div className="location-badge">📍 Matina, Davao City</div><button type="button" onClick={() => go('notifications')}><Icon name="bell" className="icon" /></button></div><div className="search-bar" onClick={() => go('search')} role="button" tabIndex={0}><Icon name="search" className="icon tiny" /> Search shops, dishes, events</div></div>
      <h2>What's hap'ning around you?</h2>
      <div className="featured-carousel"><Pill active>Food</Pill><Pill>Drinks</Pill><Pill>Desserts</Pill><Pill>Groceries</Pill><Pill>Events</Pill></div>
      <Section title="Featured Shops" action={<button type="button" className="linkish">See all</button>}>
        <div className="shops-grid">
          {[{ name: '&Matcha — Three Yards', tag: 'Cafe · Matcha', img: 'photo-1' }, { name: 'The Chinese Food', tag: 'Chinese · Dumplings', img: 'photo-2' }, { name: 'cocutie', tag: 'Bakery · Cookies', img: 'photo-3' }, { name: 'Tong Yang SM', tag: 'Hotpot · BBQ', img: 'photo-4' }].map((shop) => (
            <div key={shop.name} className="shop-card" onClick={() => go('shop-detail')} role="button" tabIndex={0}>
              <div className={`photo ${shop.img}`} />
              <div className="shop-info"><strong>{shop.name}</strong><p className="tiny">{shop.tag}</p></div>
              <Badge tone="amber">4.8</Badge>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Trending in Davao"><div className="trend-pills"><Pill>Sisilog</Pill><Pill>iced coffee</Pill><Pill>Buchi</Pill><Pill>Ramen</Pill><Pill>Frappe</Pill><Pill>Kalamansi</Pill></div></Section>
      <div className="bottom-nav">
        <button type="button" onClick={() => go('home')} className="nav-active"><Icon name="home" className="icon" /></button>
        <button type="button" onClick={() => go('search')}><Icon name="search" className="icon" /></button>
        <button type="button" onClick={() => go('order-history')}><Icon name="calendar" className="icon" /></button>
        <button type="button" onClick={() => go('notifications')}><Icon name="bell" className="icon" /></button>
        <button type="button" onClick={() => go('profile')}><Icon name="profile" className="icon" /></button>
      </div>
    </div>
  )
}

function SearchScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-search">
      <div className="navbar"><button type="button" onClick={() => go('home')} className="back-btn"><Icon name="back" className="icon" /></button><div className="search-bar active"><Icon name="search" className="icon tiny" /> Search Hap'n...</div><button type="button"><Icon name="filter" className="icon" /></button></div>
      <div className="filters"><Pill active>All</Pill><Pill>Open now</Pill><Pill>{'< 1 km'}</Pill><Pill>{'< ₱200'}</Pill><Pill>Free delivery</Pill></div>
      <Section title="Recent" action={<button type="button" className="linkish">Clear</button>}>
        <div className="search-results">
          {['minibites', 'cocutie milktea', 'fried chicken', 'roji roji'].map((query) => (
            <div key={query} className="search-result-row"><Icon name="search" className="icon tiny" /><span>{query}</span></div>
          ))}
        </div>
      </Section>
      <Section title="Trending in Davao"><div className="trend-pills"><Pill>Sisig</Pill><Pill>iced coffee</Pill><Pill>Buchi</Pill><Pill>Ramen</Pill><Pill>Frappe</Pill><Pill>Kalamansi</Pill></div></Section>
      <div className="bottom-nav">
        <button type="button" onClick={() => go('home')}><Icon name="home" className="icon" /></button>
        <button type="button" onClick={() => go('search')} className="nav-active"><Icon name="search" className="icon" /></button>
        <button type="button" onClick={() => go('order-history')}><Icon name="calendar" className="icon" /></button>
        <button type="button" onClick={() => go('notifications')}><Icon name="bell" className="icon" /></button>
        <button type="button" onClick={() => go('profile')}><Icon name="profile" className="icon" /></button>
      </div>
    </div>
  )
}

function ShopDetailScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-shop-detail">
      <button type="button" className="back-float" onClick={() => go('home')}><Icon name="back" className="icon" /></button>
      <div className="photo photo-1" />
      <div className="shop-banner"><div><strong>cocutie</strong><p className="tiny">★★★★★ 5/5 · user since 2020</p></div><Button variant="secondary">See Reviews</Button></div>
      <Section title="About the brand"><p className="tiny">Cocutie is a modern cookie brand that combines classic flavors with creative twists to deliver healthy, baked, high-quality cookies. We aim to get comfort snacks for everyone. Our specialties include butterscotch & oat cookies, brown butter chocolate chip, and peanut butter and innovation flavours.</p></Section>
      <div className="photo-grid"><div className="photo photo-3" /><div className="photo photo-5" /><div className="photo photo-6" /><div className="photo photo-1" /></div>
      <div className="menu-preview">{['Minibites', 'Jam cookies'].map((item) => (<div key={item} className="menu-item" onClick={() => go('cart')} role="button" tabIndex={0}><div className="item-photo" /><strong>{item}</strong><p className="price">₱{item === 'Minibites' ? '100.00' : '250.00'}</p></div>))}</div>
      <Button onClick={() => go('cart')}>View full menu</Button>
    </div>
  )
}

function CartScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-cart">
      <div className="screen-head"><button type="button" onClick={() => go('shop-detail')}><Icon name="back" className="icon" /></button><h3>Your bag</h3><Icon name="trash" className="icon tiny" /></div>
      <p className="subtle">Review items, add a note, adjust qty for delivery at checkout.</p>
      <Section title="Cart items">
        {[{ name: 'Minibites', price: 100, qty: 2 }, { name: 'Wintermelon Milktea', price: 85, qty: 1 }, { name: 'Buchi (8 pcs)', price: 120, qty: 1 }].map((item) => (
          <div key={item.name} className="line-item">
            <div className="item-photo mini-photo photo-1" />
            <div className="item-details"><strong>{item.name}</strong><p className="tiny">₱{item.price}</p></div>
            <div className="qty-control"><button type="button">−</button><span>{item.qty}</span><button type="button">+</button></div>
          </div>
        ))}
      </Section>
      <Section title="Payment">
        <div className="line-item"><span>Subtotal</span><strong>₱525.00</strong></div>
        <div className="line-item"><span>Delivery</span><strong>₱49.00</strong></div>
        <div className="line-item"><span>Service fee</span><strong>₱8.00</strong></div>
        <div className="line-item"><span>Discount (12% off)</span><strong>−₱63.00</strong></div>
      </Section>
      <div className="total-row"><span>Total</span><strong>₱401.25</strong></div>
      <Button onClick={() => go('pre-order')}>Checkout · ₱401.25</Button>
    </div>
  )
}

function PreOrderScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-preorder">
      <div className="screen-head"><button type="button" onClick={() => go('cart')}><Icon name="back" className="icon" /></button></div>
      <h2>Pre-Order</h2>
      <Section title="Delivery Address">
        <div className="address-box"><Icon name="location" className="icon tiny" /><div><strong>Home (Contact — Blk 10, Lot 45, Tulip Drive)</strong><p>Matina, Davao City</p></div></div>
        <button type="button" className="linkish">Edit</button>
      </Section>
      <Section title="Shop">
        <div className="address-box"><strong>The Chinese Food</strong><p>Blk 10, Lot 45, Tulip Drive · Matina, Davao City</p></div>
      </Section>
      <Section title="Delivery options">
        <label className="radio-row"><input type="radio" name="delivery" defaultChecked /> Standard delivery</label>
        <label className="radio-row"><input type="radio" name="delivery" /> Express delivery · +₱50</label>
        <label className="radio-row"><input type="radio" name="delivery" /> Scheduled delivery</label>
      </Section>
      <Section title="Deliver on"><div className="date-picker">2 / 14 2026</div></Section>
      <Section title="Vouchers"><button type="button" className="linkish">Select or enter code »</button></Section>
      <Section title="Customer note"><textarea placeholder="e.g., 'Extra crispy', 'No onions', etc." /></Section>
      <div className="total-row"><span>Total Payment</span><strong>₱175</strong></div>
      <Button onClick={() => go('out-for-delivery')}>Place Order</Button>
    </div>
  )
}

function OutForDeliveryScreen({  }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-out-for-delivery">
      <div className="screen-head"><button type="button"><Icon name="back" className="icon" /></button><h2>Reservation is Out for Delivery</h2></div>
      <Section title="Delivery Address">
        <div className="address-box"><Icon name="location" className="icon tiny" /><strong>Home (Contact — Blk 10, Lot 45, Tulip Drive)</strong><p>Matina, Davao City</p></div>
      </Section>
      <Section title="Shop">
        <div className="address-box"><strong>The Chinese Food</strong><p>Blk 10, Lot 45, Tulip Drive · Matina, Davao City</p></div>
      </Section>
      <MiniMap variant="customer" />
      <div className="delivery-status"><strong>ETA: 15 min</strong><p>Your order is on the way</p></div>
      <div className="rider-info"><div className="rider-avatar">LAN</div><div><strong>Rider Name</strong><p>Rider ID: LAN — 123</p></div><Icon name="more" className="icon tiny" /></div>
      <div className="action-buttons"><Button variant="secondary">Call</Button><Button variant="secondary">Message</Button></div>
    </div>
  )
}

function PickupScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-pickup">
      <div className="screen-head"><button type="button" onClick={() => go('out-for-delivery')}><Icon name="back" className="icon" /></button><h2>Pick-Up</h2></div>
      <Section title="Pick-Up Address">
        <div className="address-box"><Icon name="location" className="icon tiny" /><strong>The Chinese Food</strong><p>Blk 10, Lot 45, Tulip Drive · Matina, Davao City</p></div>
      </Section>
      <MiniMap variant="customer" />
      <div className="pickup-eta"><div className="circle-badge">ℹ</div><strong>Ready to pick up</strong><p>Your order is waiting at the counter</p></div>
      <div className="action-buttons"><Button variant="secondary">Order details</Button><Button>I'm here to pick up</Button></div>
    </div>
  )
}

function OrderHistoryScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-order-history">
      <div className="navbar"><HapnLogo size={24} /><h2>My orders</h2><Icon name="bell" className="icon" /></div>
      <div className="filters"><Pill active>All</Pill><Pill>In progress</Pill><Pill>This month</Pill><Pill>Cancelled</Pill></div>
      <Section title="Showing 4 of 47 orders" action={<button type="button" className="linkish">Sort »</button>}>
        <div className="orders-list">
          {[{ id: '#HP-2104', shop: 'Cocutie', items: '2 items', amount: '₱401.25', status: 'Delivered' }, { id: '#HP-2103', shop: 'MOA Cafe', items: '1 item', amount: '₱285.00', status: 'Delivered' }, { id: '#HP-2099', shop: 'Roji Roji', items: '3 items', amount: '₱520.00', status: 'Cancelled' }, { id: '#HP-2087', shop: 'Manilow', items: '2 items', amount: '₱650.00', status: 'Delivered' }].map((order) => (
            <div key={order.id} className="order-row">
              <div><strong>{order.id}</strong><p>{order.shop}</p><span className="tiny">{order.items}</span></div>
              <div className="row-end"><Badge tone={order.status === 'Delivered' ? 'green' : 'amber'}>{order.status}</Badge><strong>{order.amount}</strong></div>
            </div>
          ))}
        </div>
      </Section>
      <div className="bottom-nav">
        <button type="button" onClick={() => go('home')}><Icon name="home" className="icon" /></button>
        <button type="button" onClick={() => go('search')}><Icon name="search" className="icon" /></button>
        <button type="button" onClick={() => go('order-history')} className="nav-active"><Icon name="calendar" className="icon" /></button>
        <button type="button" onClick={() => go('notifications')}><Icon name="bell" className="icon" /></button>
        <button type="button" onClick={() => go('profile')}><Icon name="profile" className="icon" /></button>
      </div>
    </div>
  )
}

function NotificationsScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  return (
    <div className="screen customer-notifications">
      <div className="navbar"><button type="button" onClick={() => go('home')}><Icon name="back" className="icon" /></button><h2>Notifications</h2><button type="button"><Icon name="more" className="icon" /></button></div>
      <p className="subtle">Order updates, deals, and reminders. Newest first – tap any item to see details.</p>
      <div className="chips"><Pill active>All</Pill><Pill>Orders</Pill><Pill>Promos</Pill><span className="subtle-link">Mark all read</span></div>
      <p className="subtle">Showing 6 of 28 notifications</p>
      <div className="notification-list">
        {[{ icon: 'truck', title: 'Your rider is here', desc: 'Eric is at your gate with order #HP-2104', time: '2m ago' }, { icon: 'check', title: 'Order accepted', desc: 'Cocutie accepted your order #HP-2104', time: '8m ago' }, { icon: 'star', title: '15% off all milktea', desc: "Tap to see Cocutie's flash sale – ends 9PM", time: '1h ago' }, { icon: 'bell', title: 'Rate your last order', desc: 'How was MOA Cafe yesterday?', time: '18h ago' }, { icon: 'home', title: 'New shop near you', desc: '"Sushi Yama" just opened in Lanang', time: '2d ago' }, { icon: 'wallet', title: 'Refund processed', desc: '₱180.00 returned to your wallet', time: '3d ago' }].map((notif, idx) => (
          <div key={idx} className="notification-item"><Icon name={notif.icon as any} className="icon tiny" /><div className="notif-content"><strong>{notif.title}</strong><p className="tiny">{notif.desc}</p><span className="tiny subtle">{notif.time}</span></div><span className="notif-dot" /></div>
        ))}
      </div>
      <div className="pagination"><button type="button">‹</button><button type="button" className="active">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button><button type="button">5</button><button type="button">›</button></div>
      <div className="bottom-nav">
        <button type="button" onClick={() => go('home')}><Icon name="home" className="icon" /></button>
        <button type="button" onClick={() => go('search')}><Icon name="search" className="icon" /></button>
        <button type="button" onClick={() => go('order-history')}><Icon name="calendar" className="icon" /></button>
        <button type="button" onClick={() => go('notifications')} className="nav-active"><Icon name="bell" className="icon" /></button>
        <button type="button" onClick={() => go('profile')}><Icon name="profile" className="icon" /></button>
      </div>
    </div>
  )
}

function ProfileScreen({ go }: { go: (screen: CustomerScreen) => void }) {
  const [openSection, setOpenSection] = useState<string | null>('saved')
  return (
    <div className="screen customer-profile">
      <div className="navbar"><button type="button" onClick={() => go('home')}><Icon name="back" className="icon" /></button><h2>Profile</h2><Icon name="edit" className="icon tiny" /></div>
      <div className="profile-card"><div className="profile-avatar customer">HR</div><div><strong>Hannah Reyes</strong><p>+63 917 555 0103</p><Badge tone="amber">★ Hap'n Pioneer · 47 orders</Badge></div></div>
      <div className="stats-row"><div className="stat-mini"><strong>47</strong><span>ORDERS</span></div><div className="stat-mini"><strong>₱2,148</strong><span>SAVED</span></div><div className="stat-mini"><strong>12</strong><span>REVIEWS</span></div></div>
      <Section title="Account" subtitle="Tap a row to expand details">
        <AccordionRow title="Saved addresses" subtitle="3 places · Home is default" open={openSection === 'saved'} onClick={() => setOpenSection(openSection === 'saved' ? null : 'saved')}>
          <div className="accordion-content"><div className="address-item"><Icon name="location" className="icon tiny" /><div><strong>Home</strong><p>Blk 7, Lot 14, Ladislawa Garden Village, Buhangin, Davao</p></div><Badge tone="neutral">Default</Badge></div><div className="address-item"><Icon name="location" className="icon tiny" /><div><strong>Office</strong><p>2F Pryce Tower, J.P. Laurel Ave</p></div></div><div className="address-item"><Icon name="location" className="icon tiny" /><div><strong>Mom</strong><p>Matina Aplaya, Davao</p></div></div><button type="button" className="linkish">+ Add address</button></div>
        </AccordionRow>
        <AccordionRow title="Payment methods" subtitle="GCash · Visa · 4421 · Cash" open={openSection === 'payment'} onClick={() => setOpenSection(openSection === 'payment' ? null : 'payment')} />
        <AccordionRow title="Vouchers & rewards" subtitle="3 active · 1 expiring soon" open={openSection === 'vouchers'} onClick={() => setOpenSection(openSection === 'vouchers' ? null : 'vouchers')} />
        <AccordionRow title="Notifications" subtitle="All on" open={openSection === 'notif'} onClick={() => setOpenSection(openSection === 'notif' ? null : 'notif')} />
      </Section>
      <div className="bottom-nav">
        <button type="button" onClick={() => go('home')}><Icon name="home" className="icon" /></button>
        <button type="button" onClick={() => go('search')}><Icon name="search" className="icon" /></button>
        <button type="button" onClick={() => go('order-history')}><Icon name="calendar" className="icon" /></button>
        <button type="button" onClick={() => go('notifications')}><Icon name="bell" className="icon" /></button>
        <button type="button" onClick={() => go('profile')} className="nav-active"><Icon name="profile" className="icon" /></button>
      </div>
    </div>
  )
}

export function CustomerApp() {
  const [screen, setScreen] = useState<CustomerScreen>('home')
  return (
    <DeviceFrame theme="customer" className="app-customer">
      {screen === 'onboard' && <OnboardScreen go={setScreen} />}
      {screen === 'login' && <LoginScreen go={setScreen} />}
      {screen === 'signup' && <SignupScreen go={setScreen} />}
      {screen === 'home' && <HomeScreen go={setScreen} />}
      {screen === 'search' && <SearchScreen go={setScreen} />}
      {screen === 'shop-detail' && <ShopDetailScreen go={setScreen} />}
      {screen === 'cart' && <CartScreen go={setScreen} />}
      {screen === 'pre-order' && <PreOrderScreen go={setScreen} />}
      {screen === 'out-for-delivery' && <OutForDeliveryScreen go={setScreen} />}
      {screen === 'pickup' && <PickupScreen go={setScreen} />}
      {screen === 'order-history' && <OrderHistoryScreen go={setScreen} />}
      {screen === 'notifications' && <NotificationsScreen go={setScreen} />}
      {screen === 'profile' && <ProfileScreen go={setScreen} />}
    </DeviceFrame>
  )
}
