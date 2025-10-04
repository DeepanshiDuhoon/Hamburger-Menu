import Popup from 'reactjs-popup'
import './index.css'
import {GiHamburgerMenu} from 'react-icons/gi'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import {IoMdClose} from 'react-icons/io'
import {Link} from 'react-router-dom'

const Header = () => {
  const overlayStyles = {
    backgroundColor: '#ffff',
  }
  return (
    <div className="header-container">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png "
          alt="website logo"
          className="logo-img"
        />
      </Link>
      <Popup
        modal
        trigger={
          <button
            type="button"
            className="ham-btn"
            data-testid="hamburgerIconButton"
          >
            <GiHamburgerMenu />
          </button>
        }
        overlayStyle={overlayStyles}
      >
        {close => (
          <>
            <div className="popup-container">
              <div className="close-btn-container">
                <button
                  type="button"
                  onClick={() => close()}
                  className="close-btn"
                  data-testid="closeButton"
                  alt="closeButton"
                >
                  <IoMdClose />
                </button>
              </div>
              <ul>
                <div className="home">
                  <li>
                    <Link to="/" onClick={() => close()}>
                      <AiFillHome />
                      <h1 className="header">Home</h1>
                    </Link>
                  </li>
                </div>
                <div className="home">
                  <li>
                    <Link to="about" onClick={() => close()}>
                      <BsInfoCircleFill />
                      <h1 className="header">About</h1>
                    </Link>
                  </li>
                </div>
              </ul>
            </div>
          </>
        )}
      </Popup>
    </div>
  )
}
export default Header
