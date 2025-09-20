import './footer.css';
import youtubeIcon from '../../Asset/assets/youtube_icon.png';
import tiktok from '../../Asset/assets/cards/tikktok.jpg';
import instagramIcon from '../../Asset/assets/instagram_icon.png';
import facebookIcon from '../../Asset/assets/facebook_icon.png';

function Footer() {
  return (
    <div className='footer'>
      <h3>Links</h3>
      <div className='footerIcon'>
        <a href='https://www.facebook.com/aletube2' target='_blank' rel='noreferrer'>
          <img src={facebookIcon} alt='Facebook' />
        </a>
        <a href='https://www.instagram.com/alexis_alex_ii' target='_blank' rel='noreferrer'>
          <img src={instagramIcon} alt='Instagram' />
        </a>
        <a href='https://www.youtube.com/@AleTube1st' target='_blank' rel='noreferrer'>
          <img src={youtubeIcon} alt='Youtube' />
        </a>
        <a href='https://tiktok.com/@alexis_alex_ii_twitch' target='_blank' rel='noreferrer'>
          <img src={tiktok} alt='TikTok' />
        </a>
      </div>
      <h3>
        Made with love for Alex Tube by{' '}
        <a href='https://t.me/jocode216' target='_blank' rel='noreferrer' style={{ color: 'cyan' }}>
          Jocode
        </a>
      </h3>
      <span>
        Have an idea for a web project? Meet{' '}
        <a href='https://t.me/josephteka' target='_blank' rel='noreferrer' style={{ color: 'cyan' }}>
          Joseph
        </a>
      </span>
      <p className='copyrighttext'>&copy; All rights reserved</p>
    </div>
  );
}

export default Footer;
