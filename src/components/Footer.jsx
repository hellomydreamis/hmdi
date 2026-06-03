export default function Footer({ setPage }) {
  function nav(p) { setPage(p); window.scrollTo(0, 0) }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-left">
            <div className="footer-social">
              <a href="https://www.instagram.com/hellomydreamis/" target="_blank" rel="noreferrer" className="social-link">
                <img src="https://static.wixstatic.com/media/40898a93cfff4578b1779073137eb1b4.png/v1/fill/w_39,h_39,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/40898a93cfff4578b1779073137eb1b4.png" alt="Instagram" />
              </a>
              <a href="https://www.linkedin.com/in/stacey-mckinna-8686011a2/" target="_blank" rel="noreferrer" className="social-link">
                <img src="https://static.wixstatic.com/media/fcfebdfae12a44f993a94aeed8e2e66b.png/v1/fill/w_39,h_39,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/fcfebdfae12a44f993a94aeed8e2e66b.png" alt="LinkedIn" />
              </a>
            </div>
            <div className="footer-chamber">
              <a href="https://web.victoriachamber.ca/2024/Coaching,-Consulting,-Training/Winkchronicity-Ltd-9255" target="_blank" rel="noreferrer">
                <img src="https://static.wixstatic.com/media/5f529f_d04b1abeb7fa484d83c9aa779e139902~mv2.jpg/v1/fill/w_243,h_120,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/tmp_23023_3-24-2021_113145_.jpg" alt="Victoria Chamber of Commerce" />
              </a>
            </div>
          </div>
          <div className="footer-right">
            The photos you see of a glacier, I took are from an adventure I dreamed of in New Zealand. I was dropped off by helicopter on Franz Josef and stayed in a hut and ski toured for 3 days. I must have to say, it was the coldest I've ever been! The other photo's I took, are from a trip I dreamed of to take my Mom to Hawaii.
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-copy-row">
          <span>© 2026 <span className="wink">Wink</span>chronicity ® Ltd. All Rights Reserved</span>
          <span>© 2026<span className="wink">*Reverse Wish</span> ® All Rights Reserved</span>
        </div>
        <div className="footer-copy-bottom">
          © 2026 HELLO my <span className="dream-script">dream</span> is ® All Rights Reserved
        </div>
      </div>
    </footer>
  )
}
