export default function HomePage({ setPage }) {
  function nav(p) { setPage(p); window.scrollTo(0, 0) }

  return (
    <div className="page-home">

      {/* TAGLINE + LOGO ROW */}
      <div className="hero-tagline">D R E A M &nbsp; C O A C H &nbsp;/&nbsp; D I G I T A L &nbsp; D E T O X &nbsp; C O A C H &nbsp;/&nbsp; N A T U R E &nbsp; R E T R E A T S</div>
      <div className="hero-logo-row">
        <span className="wink">Wink</span><span className="chrono">chronicity</span>
        <span className="subtext">inspiring talks / public speaking / nature retreats</span>
      </div>

      {/* HERO IMAGE with overlaid text */}
      <div className="hero-img-wrap">
        <img
          src="https://static.wixstatic.com/media/5f529f_f876ee17701c4037bf5bcc7054ce796c~mv2_d_3072_1728_s_2.jpg/v1/crop/x_178,y_0,w_2715,h_1728/fill/w_1848,h_1176,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/5f529f_f876ee17701c4037bf5bcc7054ce796c~mv2_d_3072_1728_s_2.jpg"
          alt="winkchronicity nature"
        />
        <div className="hero-overlay">
          <p className="transform-heading">Transform your life today</p>
          <p className="main-quote">"Create the life you love.<br />Guided by purpose,<br />grounded in peace."</p>
          <p className="dreams-text">
            Your <strong>dreams matter...</strong><br />
            Whether big or small, new or long held,<br />
            they're the beginning of something meaningful. In a world that<br />
            moves faster every day, slowing down isn't just a <span className="luxury">luxury</span>,<br />
            <strong><em>it's essential</em></strong>
          </p>
        </div>
        <div className="mission-overlay">
          <div className="mission-label">MISSION STATEMENT:</div>
          <div className="mission-body">TO INSPIRE THE WORLD TO<br />DREAM, SHARE, AND THRIVE BY<br />FOLLOWING OUR HEARTS.</div>
        </div>
      </div>

      {/* VISION SECTION */}
      <div className="hero-tagline" style={{paddingTop:'2rem'}}>D R E A M &nbsp; C O A C H &nbsp;/&nbsp; D I G I T A L &nbsp; D E T O X &nbsp; C O A C H &nbsp;/&nbsp; N A T U R E &nbsp; R E T R E A T S</div>

      <section className="vision-section">
        <div className="vision-row">
          <div className="vision-left">
            <div className="vision-label-big">VISION</div>
            <div className="vision-logo">
              <span className="wink">Wink</span><span className="chrono">chronicity</span>
            </div>
          </div>
          <div className="vision-right">
            <img
              src="https://static.wixstatic.com/media/5f529f_58446167675b46ee8bafc5fcef8c2f02~mv2.jpg/v1/fill/w_426,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/tent.jpg"
              alt="tent"
            />
          </div>
        </div>
        <p className="vision-body-text">
          In today's always on world many feel overwhelmed distracted and disconnected from others and even your own dreams. At Winkchronicity, I help people reconnect with their dreams and live with more clarity, purpose, and peace. Through personalized coaching, digital detox support, group sessions for organizations and individuals, and tailored retreats, I guide individuals to slow down, tune in, and take meaningful steps toward a life they truly love.
        </p>
      </section>

      {/* DREAM SECTION */}
      <section className="dream-section">
        <div className="dream-left">
          <div className="dream-label">D R E A M</div>
          <div className="dream-sub">LIKE YOU NEVER <em>Dreamed</em><br /><strong>BEFORE</strong></div>
          <img
            src="https://static.wixstatic.com/media/5f529f_9ae41f2bcc264480a35bc977d294b6fd~mv2.jpg/v1/fill/w_426,h_240,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/snow.jpg"
            alt="Stacey in snow"
            className="dream-img"
            style={{marginTop:'1rem'}}
          />
        </div>
        <div className="dream-right">
          <p>Focus your energy and dedication on your goals and you will be amazed by what you can achieve</p>
          <p className="seed-quote">"It's the same size of seed to <strong>Dream big</strong> as it is to <strong>Dream small</strong>" - Stacey</p>
          <p>As I follow my purpose, Let me be your source of inspiration, to guide you on your journey towards success.</p>
        </div>
      </section>

      {/* DIGITAL DETOX SECTION */}
      <section className="detox-section">
        <div className="detox-left">
          <div className="detox-label">DIGITAL DETOX</div>
          <div className="detox-sub">PEACE, <em>Balance,</em> Time, <em>Joy</em></div>
          <img
            src="https://static.wixstatic.com/media/5f529f_d6d98a2982504eb4b9bd486fe7475ffe~mv2_d_3264_2176_s_2.jpg/v1/crop/x_8,y_292,w_3256,h_1838/fill/w_426,h_240,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/159_JPG.jpg"
            alt="Stacey outdoors"
            className="detox-img"
          />
        </div>
        <div className="detox-right">
          <p>Always feeling "on." anxious and distracted.<br />
          Are you ready to reclaim your focus, reduce stress, and reconnect with what truly matters? For 14 years, I lived without a phone or internet connection. What I found wasn't just silence, it was clarity, presence, and a deep sense of peace. This simple lifestyle helped me reconnect with my body, mind, and purpose. I've since turned those insights into a guided experience to help others step back from digital noise and return to what really matters.</p>
          <p>This isn't about disconnecting forever, it's about learning to pause, reset, and build a life where technology supports your well-being rather than steals your attention.</p>
          <p>Check out my : <a href="https://digital-detoxing.com/en/digital-detox-interview/" target="_blank" rel="noreferrer">digital-detox-interview</a></p>
        </div>
      </section>

      {/* VERA TESTIMONIAL */}
      <section className="vera-section">
        <p>Meeting Stacey would change my life forever. In the most powerful and wonderful way. We met April 2014 in Vancouver and ever since we spent 3 days together she was with me in my heart and my mind. She taught me not to judge other people and also myself. Which is an ongoing process and really hard but I believe that's one big part of being happy. When I find myself in difficult times standing still, breathing and reflecting on the situation. If I don't get an answer I think about what would Stacey tell me now. She is my life mentor and a very good friend. I am so grateful for having her in my life. -Vera Becker &nbsp;German Chocolatier seen on TV and a Finalist 💜 das grosse Backen Die Profis</p>
        <img
          src="https://static.wixstatic.com/media/5f529f_f9f1778629844e4880893fb8b8d699fa~mv2_d_3072_1728_s_2.jpg/v1/fill/w_189,h_106,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5f529f_f9f1778629844e4880893fb8b8d699fa~mv2_d_3072_1728_s_2.jpg"
          alt=""
        />
      </section>

      {/* DREAM WITH EYES OPEN */}
      <section className="dream-eyes">
        <div className="dream-word">Dream</div>
        <div className="eyes-open">WITH YOUR EYES OPEN</div>
        <div className="big-quote">Stacey is a great person and can teach you so much about yourself, get to know her if you get the chance she will bless your life. Thanks Stacey</div>
        <p className="attribution">-Mathew Robertson</p>
      </section>

    </div>
  )
}
