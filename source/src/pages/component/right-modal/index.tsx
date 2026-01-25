import React, { useEffect, useState } from "react";
import classnames from "classnames";
import "./style.scss";
import { Icon } from "@cloudscape-design/components";
import { RightModalProps } from "@/common/types";
// import { RightModalProps } from 'ts/right-modal/types';

const RightModal: React.FC<RightModalProps> = (props: RightModalProps) => {
  const {
    needMask = false,
    children,
    showModal,
    setShowModal,
    className,
    header,
    footer,
    customClose,
    showFolderIcon,
    showCloseIcon = true,
    showHeader = true,
    headFix = false,
    footerFix = false,
  } = props;

  const [showCss, setShowCss] = useState(false);
  const [underTop, setUnderTop] = useState(false);

  const clickMask = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
    needClose: boolean
  ) => {
    e.stopPropagation();
    e.preventDefault();
    !needClose && setShowModal(needClose);
  };

  // 阻止 modal 内部滚动事件冒泡到 body
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  useEffect(() => {
    window.addEventListener("scroll", () => listenScroll());
    return window.removeEventListener("scroll", () => listenScroll());
  }, []);

  useEffect(() => {
    showModalCss(true);
  }, [showModal]);

  // 阻止背景页面滚动
  useEffect(() => {
    if (showModal) {
      // 保存当前滚动位置
      const scrollY = window.scrollY;
      // 阻止 body 滚动
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";

      return () => {
        // 恢复 body 滚动
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        // 恢复滚动位置
        window.scrollTo(0, scrollY);
      };
    }
  }, [showModal]);

  const listenScroll = () => {
    const scrollTop =
      document.documentElement.scrollTop ||
      window.pageYOffset ||
      document.body.scrollTop;
    setUnderTop(scrollTop > 56);
  };

  const showModalCss = (
    isShow: boolean | ((prevState: boolean) => boolean)
  ) => {
    setTimeout(() => {
      setShowCss(isShow);
    }, 50);
  };

  const closeModal = () => {
    setTimeout(() => {
      setShowCss(false);
      setTimeout(() => {
        setShowModal(false);
      }, 300);
    }, 50);
  };

  const maskCls = classnames({
    "mask-modal": true,
    "mask-modal-color": needMask,
  });

  const modalHeaderCls = classnames({
    "right-modal-header": true,
    "header-normal": !showFolderIcon,
  });

  const rightShowCls = classnames({
    "right-modal": true,
    "right-modal-show": showCss,
    "under-top": underTop,
  });

  if (!showModal) {
    return <></>;
  }

  return (
    <div
      className={`${maskCls} ${className}`}
      onClick={(e) => clickMask(e, false)}
    >
      <div
        className={rightShowCls}
        onClick={(e) => clickMask(e, true)}
        onWheel={handleWheel}
        onTouchMove={handleTouchMove}
      >
        {showHeader && (
          <div
            className={modalHeaderCls}
            style={
              headFix
                ? {
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                  }
                : undefined
            }
          >
            {showFolderIcon && (
              <>
                <Icon name="folder" size="medium" />
                <span className="modal-header-span">{header}</span>
              </>
            )}

            {!showFolderIcon && (
              <span className="modal-header-span modal-header-span-normal">
                {header}
              </span>
            )}
            {showCloseIcon && (
              <div className="modal-header-close" onClick={closeModal}>
                {customClose ? (
                  customClose
                ) : (
                  <Icon name="close" size="medium" />
                )}
              </div>
            )}
          </div>
        )}

        <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
          {children}
        </div>
        {footer && (
          <div
            className={footerFix ? "right-modal-footer-fixed" : undefined}
            style={
              footerFix
                ? {
                    position: "sticky",
                    bottom: 0,
                    zIndex: 10,
                    backgroundColor: "#fff",
                    width: "100%",
                  }
                : undefined
            }
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default RightModal;
