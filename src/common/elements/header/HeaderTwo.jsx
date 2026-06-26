import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link'
import Nav from "./Nav";
import MobileMenu from './MobileMenu';

const HeaderTwo = () => {

  if (typeof window !== "undefined") {
    var colorMode = window.localStorage.getItem('color-mode');
  }

  const [showMMenu, SetShowMMenu] = useState(false);

  const MobileShowHandler = () => SetShowMMenu(true);
  const MobileHideHandler = () => SetShowMMenu(false);

  return (
    <>
      <header className="header axil-header header-style-6 header-light">
        <div className="header-top">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-4 col-md-6 col-12">
              <div className="logo text-center">
                <Link href="/">
                  <a>
                    <Image
                      className="dark-logo"
                      width={200}
                      height={52}
                      src="/images/logo/arzuperdelogo.png"
                      alt="Arzu Perde"
                    />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="header-bottom">
          <div className="row justify-content-center align-items-center">
            <div className="col-xl-8 col-12">
              <div className="mainmenu-wrapper d-none d-xl-block">
                <nav className="mainmenu-nav text-center">
                  <Nav />
                </nav>
              </div>
              {/* Mobile Hamburger */}
              <div className="hamburger-menu d-block d-xl-none text-center">
                <div className="hamburger-inner">
                  <div className="icon" onClick={MobileShowHandler}>
                    <i className="fal fa-bars" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu menuShow={showMMenu} menuHide={MobileHideHandler} />
    </>
  );
};

export default HeaderTwo;
