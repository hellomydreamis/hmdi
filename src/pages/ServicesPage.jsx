import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { useContent } from '../context/ContentContext'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export default function ServicesPage() {
  const { get } = useContent()
  const [bookingModal, setBookingModal] = useState(null)
  const [checkoutLoading, setCheckoutLoading] = useState(null)

  const sessions = [
    { n:1, name: get('services_session1_name')||'Cedar Session', price: get('services_session1_price')||150, body:'Working on dreams in many areas, business, travel, health, fun, adventures, working on blocks, self-limiting thoughts and beliefs. Tools to make simple steps to change. Inspire you to think outside the box, work together to be aligned with your purpose and goals.' },
    { n:2, name: get('services_session2_name')||'Douglas First Session', price: get('services_session2_price')||150, body:'To slow things down, less technology or a full detox. Make space for what you want with removing technology. Feeling more balanced, listening to your instincts, feeling more peace. "Almost everything will work again if you unplug it for a few minutes, including you." — Anne Lamott' },
    { n:3, name: get('services_session3_name')||'Maple Session', price: get('services_session3_price')||150, body:'Ideas for setting intentions, manifesting, attracting the right people, things, situations. Believing beyond what you thought was possible. Inspiring you to go for your dreams and doing what you love!' },
    { n:4, name: get('services_session4_name')||'Out In The Wild Session', price: get('services_session4_price')||200, body:'Learn how to light a fire, find fire wood, cook and learn outdoor practical tools to make you feel more comfortable in nature.' },
  ]

  async function handleStripeCheckout(item, info) {
    const priceId = get(`services_session${item.n}_stripe_price_id`) || get(`retreat_${item.key}_stripe_price_id`)
    if (!priceId) { alert('Payment not yet configured. Please contact Stacey directly.'); return }
    setCheckoutLoading(item.n || item.key)
    try {
      const stripe = await stripePromise
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout`, {
        method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`},
        body: JSON.stringify({ priceId, customerEmail:info.email, customerName:info.name, itemName:item.name, successUrl:`${window.location.origin}?booking=success`, cancelUrl:`${window.location.origin}?booking=cancelled` }),
      })
      const { sessionId, error:fnError } = await res.json()
      if (fnError) throw new Error(fnError)
      await stripe.redirectToCheckout({ sessionId })
    } catch(err) { alert('Checkout error: '+err.message) }
    finally { setCheckoutLoading(null) }
  }

  return (
    <div className="clone-page">
      <div className="page-header">
        <div className="hero-tagline">D R E A M &nbsp; C O A C H &nbsp;/&nbsp; D I G I T A L &nbsp; D E T O X &nbsp; C O A C H &nbsp;/&nbsp; N A T U R E &nbsp; R E T R E A T S</div>
        <div className="hero-logo-row">
          <span className="wink">Wink</span><span className="chrono">chronicity</span>
          <span className="subtext">inspiring talks / public speaking / nature retreats</span>
        </div>
      </div>

      <div className="clone-section">
        <span className="about-label">A B O U T &nbsp;&nbsp; Winkchronicity</span>
        <h1>Services</h1>

        <p>Is to help you dream by reminding you that, with a bit of guidance, anything is possible.<br />I can help slow things down. The same applies to all tools. Because they allow us to do so much, we forget how to live without them. That is the key I will teach from the wisdom of not owning a phone and internet connection for 14 years. I can help you learn that technology does not have to be the only way to create success. With the right support and guidance, there is no limit to what can be accomplished. The nature retreats I teach have come from spending 4 months each year in my tent learning from nature for over 13 years. My goal is to help others find their own unique way to success, without relying on technology alone, by blending the wisdom of nature and from living it, I will support you!</p>
        <p>I would love to help you</p>
        <p>I specialize in creating unique learning experiences so that you can achieve your life goals and dreams with greater focus and clarity. Below are just some small examples of what I offer. Digital Detox, Dreams, Time in Nature and Public Speaking Packages</p>
        <p>My Goal</p>
        <blockquote>"Stacey is a profound source of Love, Wisdom and Service and I am so blessed to know her I wish so deeply that her Message will spread far and wide, as it truly has the power to change the world"<br />-Ethan Robillard</blockquote>

        {sessions.map(s => (
          <div className="session-block" key={s.n}>
            <h2>{s.name} &nbsp;&nbsp; *{s.body}</h2>
            <div className="session-book-row">
              <span className="session-price">CA${Number(s.price).toLocaleString()}</span>
              <button className="book-btn" onClick={() => setBookingModal(s)} disabled={checkoutLoading===s.n}>
                {checkoutLoading===s.n ? 'Loading…' : 'Book Now'}
              </button>
            </div>
          </div>
        ))}

        <blockquote className="big-quote">"I met Stacey travelling solo far from home in a big city that I was intending on just passing through to get back onto my journey, Stacey kind of changed not only my trip but my life. She took me camping for a week and showed me a side of life I'd forgotten, to be present and have faith in life and what happened during this time was undeniable! I've never met a person who gives with their heart so willingly to strangers, what a fantastic human. I felt lighter after this in every way, she even took some of my stuff back home with her to Vancouver so I could travel with more ease on my bicycle trip into Mexico." - Mathew Robertson</blockquote>

        <h2>Investment</h2>
        <p>Together, well work through what's holding you back, and work together to remove what is not needed. We will clarify your vision, and I will help you take small, powerful steps to move forward. I'd love to support you in writing your next exciting chapter.</p>
        <p>"The world would be a much better place. If there were a lot more Stacey's". - Adam Glover. Biked almost the world, amazing!</p>

        <div className="retreats-block">
          <p>Time away in Nature to reconnect:</p>
          <p>1-3 days away to slow life down, go back to basics, and sleep in a tent, prepare healthy food mindfully cooked on an open fire, gratitude, and shower in a cold water, meditate / relax, work on your dreams and release old limits, and detox from technology.</p>
          <p>1 on 1 or group retreats available.</p>
          <p>Winkchronicity pledges 10% of revenue from services to *Reverse Wish to make wishes come true.</p>
          <h3>Nature Retreats</h3>
          <div className="retreat-item">
            <p><strong>Wink Retreat Intro Special</strong></p>
            <p>1 half day retreat CA${get('retreat_wink_intro_price')||333} per person 3 hrs. Includes a healthy vegetable soup cooked with love. Retreat meals in Victoria and Sooke will be prepared on a cooking stove instead of an open flame. Group retreats min of 2 people</p>
            <button className="book-btn" onClick={() => setBookingModal({key:'wink_intro',name:'Wink Retreat Intro',price:get('retreat_wink_intro_price')||333})}>Book Retreat</button>
          </div>
          <div className="retreat-item">
            <p>2 days 1 night CA${get('retreat_group_2day_price')||633} per person. &nbsp;3 days 2 nights CA${get('retreat_group_3day_price')||933} per person.</p>
            <p>With this package, you will receive healthy food cooked together with love. As well as essential camping equipment all that is needed is your own sleeping bag!</p>
            <button className="book-btn" onClick={() => setBookingModal({key:'group_2day',name:'Group Retreat 2 Days',price:get('retreat_group_2day_price')||633})}>Book 2-Day</button>
            {' '}<button className="book-btn" onClick={() => setBookingModal({key:'group_3day',name:'Group Retreat 3 Days',price:get('retreat_group_3day_price')||933})}>Book 3-Day</button>
          </div>
          <div className="retreat-item">
            <p><strong>Private retreat for 1</strong></p>
            <p>2 days 1 night CA${get('retreat_private_2day_price')||1233}, &nbsp;3 day 2 nights CA${get('retreat_private_3day_price')||1833}</p>
            <p>With this package, you will receive healthy food cooked together with love. As well as essential camping equipment all that is needed is your own sleeping bag!</p>
            <p>(Payment in full is required to confirm the dates and time of retreat.)</p>
            <button className="book-btn" onClick={() => setBookingModal({key:'private_2day',name:'Private Retreat 2 Days',price:get('retreat_private_2day_price')||1233})}>Book 2-Day</button>
            {' '}<button className="book-btn" onClick={() => setBookingModal({key:'private_3day',name:'Private Retreat 3 Days',price:get('retreat_private_3day_price')||1833})}>Book 3-Day</button>
          </div>
          <div className="cancel-policy">
            <p><strong>Cancellation Policy:</strong></p>
            <p>*Cancellations on the day of the sessions are non-refundable and non-transferable.</p>
            <p>Retreats Cancellations: If you decide to cancel your Retreat, the following fees apply at the time when we receive written notice of your cancellation.</p>
            <p>31 to 60 days or more $0<br />8 to 30 days $50<br />5 to 7 days 50% of trip cost<br />0 to 4 days 100% of trip cost</p>
          </div>
        </div>

        <h2>Group Workshops Packages, Digital detox, HELLO my dream is and *Reverse Wish</h2>
        <p>HELLO My Dream Is, session is a creative and inspiring space designed to help participants reconnect with their hopes, goals, and possibilities for the future, no matter where they are in their journey. Here's what the session includes: Dream Stickers. Each participant will receive a sticker where they can write a dream of theirs. This small act helps make dreams visible, shared, and more real. Big Dreaming Encouragement and reminds us many people are afraid to dream big, but giving yourself permission to dream is where it all begins. The session is designed to be supportive, uplifting, and accessible to everyone. "Trusted by organizations including: Beacon Community Services' Laurel House and Victoria Brain Injury Society.</p>
        <blockquote>"Stacey's workshop was a beautiful moment of clarity and connection. Her calm presence, intuitive facilitation, and gentle guidance left everyone feeling seen, inspired, and ready to embrace what matters most." -Pam Prewett Executive Director Victoria Brain Injury Society</blockquote>

        <div className="org-logos">
          <img src="https://static.wixstatic.com/media/5f529f_bc91f6c08e254e2db5eac9cf5d044839~mv2.webp/v1/fill/w_338,h_171,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/cropped-VBIS-Logo-No-Background.webp" alt="Victoria Brain Injury Society" />
          <img src="https://static.wixstatic.com/media/5f529f_259b3edecf1049a78f6d1f8e9d09c0e1~mv2.png/v1/fill/w_234,h_207,al_c,lg_1,q_85,enc_avif,quality_auto/beacon.png" alt="Beacon Community Services" />
        </div>

        <h3>What is ?</h3>
        <img src="https://static.wixstatic.com/media/5f529f_30ef6930736541468e5583279a1fdb86~mv2.jpg/v1/fill/w_206,h_144,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Karten-04_edited.jpg" alt="hello tag" className="inline-img" />
        <h2>We're redefining name tags, one dream at a time. These writable tags invite you to share your dream, not just your title, creating real connection at events, gatherings, classrooms, and beyond. Ready to make your next event unforgettable? By purchasing tags for your event, you're supporting not just dreams, but doing good, too! 50% of all tags profits at events go to *Reverse Wish to make wishes come true. Just like the standard ones worn at conferences with HELLO My Name Is printed on them. HELLO my dream is, makes everyone's dreams visible, when we meet, beyond just names in the industry, we can see each other's dreams and how to best support each other. Best said by Cameron Herold in "Everyone's An Artist" one of the reasons "Vivid Vision" and "Can you Imagine" techniques are so powerful is that they encourage people to turn private ideas public. He has noticed that once people commit an idea to paper, once they start sharing it with people, they seem to feel a commitment to making it happen. What's more, he says "People are going to begin conspiring to help you make it come true; they'll work towards it too." Turns out that people get pretty excited about the idea of making "crazy" ideas come to life. To see more @hellomydreamis</h2>

        <h2>DIGITAL DETOX PACKAGE</h2>
        <h3>What is ?</h3>
        <blockquote>"In an age of constant movement, nothing is more urgent than sitting still." —Pico Iyer</blockquote>
        <p>To slow things down, your mind and memory must be used, like a bicycle makes our legs stronger, using you mind makes it stronger. Is an idea to bring peace and more balance and face to face connections. Being present in this moment and strengthening are attention so we are not always busy, to look to the inside for the answers, instead of always going to the outside.</p>
        <h2>"Almost everything will work again if you unplug it for a few minutes, including you." — Anne Lamott</h2>
        <h2>I see there is an imbalance, we have the desire to fulfill every thought, and we are the furthest from being fulfilled. My goal is to be an example to others of what is possible by tapping into our ability to focus. It's amazing what we can create without the use of regular tools and I aim to inspire people to do this without phones, computers, internet access, with outside of the box thinking. "If you do the same things as everyone else, you will have the same results as everyone else". By questioning the way things are done instead of just following along. We can rewrite the way we do things and achieve greater focus and peace in our lives. Write a new story!</h2>
        <h2>Digital Detox Package is an outside of the box thinking and experience that combines knowledge and storytelling and interaction Q&As, Keynote Presentations. To create more peace and meaningful connections. I will share ideas to implement tools to create more balance. To use and strengthen your intuition and memory. Slow things down. As I learned this from living without a phone. I tailored this to the areas of your concern, for businesses, Schools and beyond. To improve a greater balance and peace and efficiency in your life.</h2>

        <h3>What is ?</h3>
        <h2>*REVERSE WISH KINDNESS PACKAGE</h2>
        <p>*Reverse Wish is an idea to set kindness in motion. To make someone else's wish come true by giving, sharing or helping. Do you love the idea of spreading sharing and kindness and new connections? "I see life like a puzzle you are either the piece that needs something or you have something to give." Puzzles where created to be given out. You can find 1 match or all to create the puzzle. When you do find a matching piece, with your heart make a *reverse wish by sharing, caring or giving. The *Reverse Wish Kindness Package The idea is to set kindness in motion. as part of this game, people join in and spread the act of making a *reverse wish for someone. It is an innovative, interactive fun way where everyone gets involved in the experience with connections that inspire sharing and kindness, Q&As, Keynote Presentations & Gifts to take home and share. Puzzles can be customized to your ideas or logos.</p>
        <img src="https://static.wixstatic.com/media/5f529f_5f378c5c23724300abb3c0ed60d4c4ba~mv2_d_3181_1709_s_2.jpg/v1/fill/w_690,h_342,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20190414_113946.jpg" alt="reverse wish event" className="full-img" />
        <h3>How?</h3>
        <p>*Reverse Wish Kindness Package attach the puzzle piece to a badge of the attendee (conference) or hand out Universities, Schools, Gathering, Parties, Weddings and hang around the neck. When given out it will be explained the idea of *Reverse Wish and the intention to in some way, do a kind act for the person with the matching piece or find all to build the whole puzzle. Creating many connections!</p>
        <div className="inline-imgs-row">
          <img src="https://static.wixstatic.com/media/5f529f_1fab31da7db64cdf8ffcbc9984aa3157~mv2.jpg/v1/crop/x_197,y_1202,w_1398,h_1657/fill/w_306,h_362,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/puzzle%20piece.jpg" alt="puzzle piece" />
          <img src="https://static.wixstatic.com/media/5f529f_5f8289171d7443fc817761d9b74661e6~mv2.jpg/v1/fill/w_392,h_396,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20190414_113741.jpg" alt="reverse wish group" />
        </div>
        <h3>Why?</h3>
        <p>*Reverse Wish Is a kindness moment I wish to spread, to create more sharing and kindness in the World. Where it becomes normal to make another person wish come true. I wanted to spread it on a bigger scale to create and inspire a spiral of sharing and wishes coming true beyond what I could imagine. The intention is to bring people together, create sharing which would have not normally have happened. Who knows where it will go! *Reverse Wish Kindness Package is an emotional experience that combines storytelling and interaction to create kindness and meaningful connections.</p>
        <h3>About me</h3>
        <img src="https://static.wixstatic.com/media/5f529f_c47b5d11088f41feb901ecfe91169734~mv2_d_3600_2392_s_2.jpg/v1/fill/w_420,h_256,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/stac.jpg" alt="Stacey" className="inline-img" />
        <p>I'm currently working on a few big dreams of my own. One is to have HELLO, my dream is… to have my tags at events around the world, sparking deeper conversations and helping spread kindness. Giving 50% profits to *Reverse Wish a kindness movement created 14 years ago to make wishes come true for others.</p>
        <p>Another dream of mine is to speak on the TED main stage. I had the privilege of working with TED Talks at their main conference for five years, a dream come true in itself. During that time, I listened to and spoke with some of the most inspirational people in the world, an experience that challenged me to push beyond my own limits and dream even bigger.</p>
      </div>

      {bookingModal && <BookingModal item={bookingModal} onClose={() => setBookingModal(null)} onCheckout={handleStripeCheckout} loading={!!checkoutLoading} />}
    </div>
  )
}

function BookingModal({ item, onClose, onCheckout, loading }) {
  const [form, setForm] = useState({ name:'', email:'', notes:'' })
  function handleSubmit(e) { e.preventDefault(); if (!form.name||!form.email) return; onCheckout(item, form) }
  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>{item.name}</h2>
        <p className="modal-price">CA${Number(item.price).toLocaleString()}</p>
        <form onSubmit={handleSubmit}>
          <div className="modal-field"><label>Your Name</label><input type="text" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required /></div>
          <div className="modal-field"><label>Email</label><input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required /></div>
          <div className="modal-field"><label>Notes (optional)</label><textarea value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} rows={3} /></div>
          <button type="submit" className="book-btn" disabled={loading} style={{width:'100%',marginTop:'1rem'}}>{loading ? 'Redirecting…' : `Pay CA$${Number(item.price).toLocaleString()}`}</button>
        </form>
      </div>
    </div>
  )
}
