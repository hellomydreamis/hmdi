import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await supabase.from('inquiries').insert([{ name: form.name, email: form.email, service: form.subject, message: form.message, status: 'new' }])
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) { console.error(err) }
    finally { setSubmitting(false) }
  }

  return (
    <div className="clone-page">
      <section className="clone-section">

        <h3>Contact me,</h3>
        <h3>I would Love to help</h3>

        <img src="https://static.wixstatic.com/media/5f529f_160e3d8903e2416190ded8deb3899e2e~mv2_d_3888_2592_s_4_2.jpg/v1/fill/w_454,h_310,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2055%20(1)_JPG.jpg" alt="Contact Stacey" className="inline-img" />

        <h2>I value your business and your time. To set up an appointment, please contact me by email or the web form bellow. Coaching session done in person or by video call.</h2>

        {submitted ? (
          <div className="form-success-msg">
            <p>✓ Message sent! Stacey will be in touch soon.</p>
            <button className="book-btn" onClick={() => setSubmitted(false)}>Send Another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form-clone">
            <div className="clone-field">
              <input type="text" placeholder="Name" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} required />
            </div>
            <div className="clone-field">
              <input type="email" placeholder="Email" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} required />
            </div>
            <div className="clone-field">
              <input type="text" placeholder="Subject" value={form.subject} onChange={e => setForm(f=>({...f,subject:e.target.value}))} />
            </div>
            <div className="clone-field">
              <textarea placeholder="Message" rows={5} value={form.message} onChange={e => setForm(f=>({...f,message:e.target.value}))} required />
            </div>
            <button type="submit" className="book-btn" disabled={submitting}>{submitting ? 'Sending…' : 'Send'}</button>
          </form>
        )}

        <h2>Testimonials:</h2>

        {TESTIMONIALS.map((t, i) => (
          <div className="testimonial-clone" key={i}>
            <p>{t}</p>
          </div>
        ))}

        <img src="https://static.wixstatic.com/media/5f529f_0f283cd2329048459d7127f1c0d9c846~mv2_d_2048_1536_s_2.jpg/v1/fill/w_661,h_496,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1910_JPG.jpg" alt="" className="full-img" />
        <p>©Winkchronicity ® Ltd.</p>

      </section>
    </div>
  )
}

const TESTIMONIALS = [
  `Stacey is an incredible, inspiring person. I met her when I was travelling and living in Canada. Since then she has been my angel along my journey. She does things a little different then most people I know and that is what sets her and her ideas apart from everything else and what makes her ideas very inspiring. The things she does, she does with her full heart. I never met someone who is able to believe so strongly in her dreams and so finds a way to make the dreams reality. For her ideas and dreams she goes through all the ups and downs which show up along the way. So reverse wish is her heart project and I know it will work and it will be amazing. The stories she shared with me changed the whole outcome of my trip and still changes the way I see things now. It turned a lot in myself around. When I was travelling I really wished to go surfing and to live in a lovely surrounding where I feel home. You must know, in general I'm more of a scared person and it's not easy for me to believe in big dreams come true, but Stacey and her stories helped me. I ended up living on Vancouver Island in the town of Tofino. So I stayed for almost 9 months, even though most people told me I won't find a place to live in Tofino. It's almost impossible. But I did and it was better than I could have ever imagined. I lived and worked for the Botanical Gardens (I'm a landscape architect, so that was perfect). I lived next to the ocean, in a small wooden hut, next to flowers, I went surfing a couple of times a week and I met amazing people. So that is my story. I'm sure if Stacey's idea reached that in me, it will spread and reach a lot of people and change their life for the good. -Edith Vollmer -Landscape Architect`,
  `Stacey may be the wisest Canadian I've ever met. I have had over a dozen sessions with her, and have appreciated every one of them. She will tell you, "When I started making decision with love and not fear, things flowed to me so easy, it changed my life." If you work with Stacey, you can change your own life from fear to ease as well. Stacey is Canada's living Francis of Assisi. I have seen her perform physical miracles right before my eyes. Some have made me scratch my head for years afterwards. But the miracle Stacey performs in your heart will stay with you forever. -Dr. Rich van Schaik Former Director of Transcendental meditation Vancouver.`,
  `It has been incredibly helpful to talk with Stacey. She has inspired me and encouraged me to put my dreams into action. It's amazing how much science has come out in the last few years about the connection between our thoughts and our future actions. Stacey has encouraged me to follow my dreams with practical tools that I can make a part of my daily life. This isn't just Hocus Pocus and woo woo. She's the real deal. She truly lives out what she encourages others to do. Truly an extraordinary person who has an amazing gift of encouragement. I can't recommend her dream sessions enough. She covered more material in one visit than my therapist did over the course of 10 visits, and actually gave me practical tools that I could write down, think about and then act on. Of course, you have to do the work for anything to work. But I found this was such a much more constructive use of my financial resources as far as therapy goes. So yes, Stacey is an amazing person, but also she's just incredibly effective in helping people realize their potential. Thank you so much Stacey! You've truly been such a blessing to my life! -Kristina Hochheim Owner of Brü Bike and Artist and Designer @k.hochheim_design`,
  `I've known Stacey for nearly eight years, and in that time, she has been a consistent light in my life. She's more than just a coach, she is a shaman—she's a deeply intuitive healer whose presence alone brings calm, clarity, and connection. Stacey has a beautiful way of teaching that feels more like remembering something your soul always knew. She speaks the language of miracles and teaches how to recognize the "winks" from the Universe, those small, magical signs that guide and affirm us. Her wisdom about attraction, energy, and alignment has helped me transform and shift. What makes Stacey truly special is her authenticity. She doesn't just teach spiritual principles, she embodies them. Every conversation, every session with her leaves you feeling uplifted, empowered, and reconnected to yourself and to the greater flow of life. Working with Stacey is a gift I cherish, and I recommend her wholeheartedly to anyone ready to heal, awaken, and attract a life filled with meaning, magic, and miracles. Also, I recommend camping with Stacey - she is pro for those who want to learn more gentle survival skills in the wild. -Anya Helping people connect with their hearts Gaia @oceans.darkness`,
  `"Hello there I just wanted to say how amazing a person Stacey is. I have known Stacey for about a year and she has changed my life! Her words of wisdom touch me deeply every time we get to chat. Stacey has helped me find my spirituality in nature and all things that don't make sense she has helped me make sense of it. I have a dream book I write in often not just for me but dreams I have for others. I can not say enough about how lovely a person Stacey. I know she is changing the world one person at a time. And has helped be be a better me. Thanks Stacey" -Jennifer Hornberger`,
  `"I met Stacey in August 2019 in Whistler, BC, where I had recently moved for a job opportunity. I remember that day very clearly because I was feeling confused - I was unhappy in a toxic and abusive relationship for 3 years and 2 days before that I had met someone new at my work place and was feeling torn up inside over what to do. That day I had gone to the Village to distract myself with some shopping. While stopping to rest on some lounge chairs by the creek, a lady on the next seat over asked me if I had a pair of scissors to cut something with. I didn't have anything with me but I asked about what she was holding as it looked like pieces of wood. Little did I know that she was a Dream Coach who would significantly impact my life that day and continue to be an inspiration and friend nearly 2 years later! I can never fully return the amazing kindness and insight she provided me in that moment. What Stacey was working on was a Reverse Wish puzzle and I felt fascinated by the concept of a "reverse wish". She went on to explain the idea and then told me a bit of her life experience and what she did as a Dream Coach. She then asked about me and I felt safe enough to share honestly what was troubling me. After thoroughly listening to my story, she encouraged me to follow my heart and explained how to recognize "winks" in daily life. She then told me she had a good feeling about this new person. After a lovely chat, I went on my way. Stacey is amazingly intuitive and while she didn't have a crystal ball in front of her, she might as well have because six months later I looked up her up on Google in order to email her the good news that I had been able to get out of my abusive relationship and had been dating the new person from work for several months! I had seriously taken her advice on following my intuition and trusting myself and it really worked! I even wrote reverse wishes for others in my journal. Almost two years later, I am happily married to that same person and we were thrilled to welcome our first baby very recently. I wrote to her again after over a year and was delighted that she remembered me in detail! Not only do I consider Stacey an amazing coach, she is also a friend. She is a very kind and generous person who is understanding, non-judgmental, and full of love. I highly recommend working with Stacey as she will assist you in discovering and fulfilling your deepest wishes, hopes, and dreams. When I met her, I was going through one of the darkest times of my life. It has been amazing how that has shifted for me and I believe whole-heartedly that the right people show up at the right time and in the the right ways to help. I will always be grateful to Stacey for reigniting the magic of dreams inside me and I wish her all the best with her journey helping others to reach their full potential." -Angelene O - Mother`,
  `In 2015 I first had the pleasure of meeting Stacey in the middle of the Yukon. I was cycling and Stacey showed extreme kindness from the bottom of her heart by stopping and insisting a needy cyclist that I was, except bags of food. Stacey was insistent I was more needing then her. This is a prime example of the warm and caring person Stacey is. After getting to know Stacey over these past years. I have found her to be one of the most honest and down to earth people I have ever meet. she has a fantastic outlook on life. I am grateful to have Stacey as a friend. Stacey is a highly motivated individual and a inspiration to us all. I am confidant she would be able to help you with your endeavors. I would not hesitate in the slightest to recommend Stacey. -Adam Glover adamglovercycling.com (Biked London to New Zealand) (Philadelphia to Alaska to Argentina) almost around the World, Amazing!!`,
]
