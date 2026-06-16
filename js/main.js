    const scenes = [...document.querySelectorAll(".scene")];
    const images = [...document.querySelectorAll(".product-image")];
    const productWrap = document.getElementById("productWrap");
    const soundRings = document.getElementById("soundRings");
    const heroProduct = document.querySelector(".hero-product");
    let parallaxFrame = 0;

    window.addEventListener("scroll", () => {
      if (parallaxFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      parallaxFrame = requestAnimationFrame(() => {
        heroProduct.style.setProperty("--hero-shift", Math.min(window.scrollY * .08, 38) + "px");
        parallaxFrame = 0;
      });
    }, { passive: true });

    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = Number(entry.target.dataset.scene);
        scenes.forEach((scene) => scene.classList.toggle("active", scene === entry.target));
        images.forEach((image) => image.classList.toggle("active", Number(image.dataset.image) === index));
        const powered = entry.target.dataset.power === "true";
        productWrap.classList.toggle("bass-active", powered);
        soundRings.classList.toggle("active", powered || index === 1);
      });
    }, { rootMargin: "-38% 0px -38% 0px", threshold: 0 });
    scenes.forEach((scene) => sceneObserver.observe(scene));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: .14 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done) return;
        entry.target.dataset.done = "true";
        const target = Number(entry.target.dataset.count);
        const suffix = entry.target.dataset.suffix || "";
        const start = performance.now();
        const duration = 1200;
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          entry.target.textContent = Math.round(target * eased).toLocaleString("vi-VN") + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: .5 });
    document.querySelectorAll("[data-count]").forEach((counter) => counterObserver.observe(counter));

    const modal = document.getElementById("videoModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalYtLink = document.getElementById("modalYtLink");
    const videoFrame = document.getElementById("videoFrame");
    const modalPanel = modal.querySelector(".modal-panel");
    const closeModal = () => {
      modal.classList.remove("open");
      document.body.classList.remove("modal-open");
      videoFrame.src = "";
      modalPanel.classList.remove("portrait");
    };
    document.querySelectorAll("[data-video-title]").forEach((card) => {
      card.addEventListener("click", () => {
        const embedUrl = card.dataset.videoUrl;
        modalTitle.textContent = card.dataset.videoTitle;
        if (embedUrl) {
          videoFrame.src = embedUrl + "?autoplay=1&rel=0";
          modalYtLink.href = embedUrl.replace("/embed/", "/watch?v=");
          modalYtLink.style.display = "";
          if (card.dataset.videoPortrait) modalPanel.classList.add("portrait");
          else modalPanel.classList.remove("portrait");
        } else {
          videoFrame.src = "";
          modalYtLink.style.display = "none";
        }
        modal.classList.add("open");
        document.body.classList.add("modal-open");
        modal.querySelector(".close-modal").focus();
      });
    });
    modal.querySelector(".close-modal").addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });

    const productData = {
      "sm01": {
        name: "SM-01",
        tagline: "Karaoke nhỏ gọn",
        description: "Dòng loa nhỏ gọn dành cho nhu cầu karaoke và nghe nhạc hằng ngày trong những không gian vừa phải.",
        images: ["assets/products/sm-01/SM01.1.png", "assets/products/sm-01/SM01.2.png"],
        specs: [["Dòng sản phẩm", "Karaoke nhỏ gọn"], ["Phù hợp", "Không gian vừa phải"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm02": {
        name: "SM-02",
        tagline: "Thiết kế thủ công. Đẹp như đồ nội thất.",
        description: "SM-02 kết hợp thùng gỗ bọc da cao cấp, hệ thống 2 Treble + 2 Bass 20cm và kết nối linh hoạt cho karaoke, nghe nhạc trong không gian sống hiện đại.",
        images: ["assets/hero/sm02-front.png", "assets/hero/sm02-45.png", "assets/hero/sm02-side.png", "assets/hero/sm02-back.png", "assets/hero/sm02-power.png"],
        specs: [["Công suất", "400W–600W"], ["Hệ thống loa", "2 Treble + 2 Bass 20cm"], ["Pin", "4–6 giờ"], ["Kết nối", "Bluetooth 5.0, USB, Jack 6.5"], ["Micro", "2 Micro UHF"], ["Kích thước", "56 × 25.5 × 28 cm"], ["Trọng lượng", "12.2 kg"], ["Hoàn thiện", "Thùng gỗ bọc da"]]
      },
      "sm03": {
        name: "SM-03",
        tagline: "Dòng cơ bản",
        description: "Lựa chọn tiếp cận hệ sinh thái âm thanh SOMAS với thiết kế thực dụng cho nhu cầu giải trí cơ bản.",
        images: ["assets/products/sm-03/SM03.1.png", "assets/products/sm-03/SM03.2.png", "assets/products/sm-03/SM03.3.png", "assets/products/sm-03/SM03.4.png"],
        specs: [["Phân khúc", "Cơ bản"], ["Phù hợp", "Giải trí hằng ngày"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm04": {
        name: "SM-04",
        tagline: "Loa di động đa năng",
        description: "Dòng loa di động với thiết kế linh hoạt, phù hợp cho nhiều không gian và nhu cầu giải trí khác nhau.",
        images: ["assets/products/sm-04/SM04.1.png", "assets/products/sm-04/SM04.2.png", "assets/products/sm-04/SM04.3.png"],
        specs: [["Dòng sản phẩm", "Loa di động"], ["Phù hợp", "Đa không gian"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm04-pro": {
        name: "SM-04 PRO",
        tagline: "Nâng cấp chuyên nghiệp",
        description: "Phiên bản PRO của SM-04 với hiệu năng được nâng cao, dành cho người dùng cần trải nghiệm âm thanh chuyên nghiệp hơn.",
        images: ["assets/products/sm-04 pro/SM04Pro.1.png", "assets/products/sm-04 pro/SM04Pro.2.png", "assets/products/sm-04 pro/SM04Pro.3.png", "assets/products/sm-04 pro/SM04Pro.4.png"],
        specs: [["Phân khúc", "Chuyên nghiệp"], ["Phù hợp", "Giải trí đa dụng"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm05": {
        name: "SM-05",
        tagline: "Âm thanh sân khấu",
        description: "Dòng loa hướng đến chất lượng âm thanh sân khấu, phù hợp cho những không gian lớn và nhu cầu trình diễn.",
        images: ["assets/products/sm-05/SM05.1.png", "assets/products/sm-05/SM05.2.png", "assets/products/sm-05/SM05.3.png", "assets/products/sm-05/SM05.4.png"],
        specs: [["Dòng sản phẩm", "Sân khấu"], ["Phù hợp", "Không gian lớn"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm06-pro": {
        name: "SM-06 PRO",
        tagline: "Hiệu năng đỉnh cao",
        description: "Dòng loa SOMAS hướng đến nhu cầu trình diễn mạnh mẽ và không gian giải trí cần độ phủ âm thanh tốt.",
        images: ["assets/products/sm-06-pro/SM06.png"],
        specs: [["Phân khúc", "Hiệu năng cao"], ["Phù hợp", "Karaoke và giải trí"], ["Tư vấn cấu hình", "Theo không gian"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm07": {
        name: "SM-07",
        tagline: "Dễ dàng di chuyển",
        description: "Thiết kế linh hoạt cho người dùng ưu tiên khả năng bố trí, di chuyển và sử dụng trong nhiều không gian.",
        images: ["assets/products/sm-07/SM07.png", "assets/products/sm-07/SM07V.png"],
        specs: [["Ưu điểm", "Linh hoạt"], ["Phù hợp", "Nhiều không gian"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm08": {
        name: "SM-08",
        tagline: "Loa gia đình di động",
        description: "Mẫu loa hướng đến trải nghiệm âm thanh linh hoạt trong gia đình và những buổi giải trí cần di chuyển thuận tiện.",
        images: ["assets/products/sm-08/SM08-1.png", "assets/products/sm-08/SM08-5.png", "assets/products/sm-08/SM08-6.png", "assets/products/sm-08/SM08-7.png"],
        specs: [["Dòng sản phẩm", "Loa di động"], ["Phù hợp", "Không gian gia đình"], ["Tư vấn cấu hình", "Theo nhu cầu"], ["Bảo hành loa", "12 tháng"]]
      },
      "sm11": {
        name: "SM-11",
        tagline: "Karaoke gia đình cao cấp",
        description: "Một lựa chọn nổi bật cho không gian gia đình hiện đại, chú trọng hình thức hoàn thiện và trải nghiệm karaoke.",
        images: ["assets/products/sm-11/sm11.png", "assets/products/sm-11/SM11-2.png", "assets/products/sm-11/SM11-4.png"],
        specs: [["Phân khúc", "Gia đình cao cấp"], ["Nhu cầu", "Karaoke tại nhà"], ["Thư viện ảnh", "3 góc sản phẩm"], ["Bảo hành loa", "12 tháng"]]
      }
    };

    const productModal = document.getElementById("productModal");
    const detailImage = document.getElementById("detailImage");
    const thumbnailRow = document.getElementById("thumbnailRow");
    const galleryCount = document.getElementById("galleryCount");
    const galleryPrev = document.getElementById("galleryPrev");
    const galleryNext = document.getElementById("galleryNext");
    const zoomLevel = document.getElementById("zoomLevel");
    const detailSpecs = document.getElementById("detailSpecs");
    const detailNote = document.getElementById("detailNote");
    let activeProduct = null;
    let activeImage = 0;
    let zoom = 1;

    const setZoom = (nextZoom) => {
      zoom = Math.min(2.5, Math.max(.75, nextZoom));
      detailImage.style.setProperty("--zoom", zoom);
      zoomLevel.textContent = Math.round(zoom * 100) + "%";
    };

    const showProductImage = (index) => {
      if (!activeProduct) return;
      activeImage = (index + activeProduct.images.length) % activeProduct.images.length;
      detailImage.style.opacity = "0";
      window.setTimeout(() => {
        detailImage.src = activeProduct.images[activeImage];
        detailImage.alt = `${activeProduct.name} - ảnh ${activeImage + 1}`;
        detailImage.style.opacity = "1";
      }, 90);
      galleryCount.textContent = `${activeImage + 1} / ${activeProduct.images.length}`;
      [...thumbnailRow.children].forEach((thumb, thumbIndex) => thumb.classList.toggle("active", thumbIndex === activeImage));
      setZoom(1);
    };

    const openProductModal = (productKey) => {
      activeProduct = productData[productKey];
      if (!activeProduct) return;
      document.getElementById("productModalTitle").textContent = activeProduct.name;
      document.getElementById("detailTagline").textContent = activeProduct.tagline;
      document.getElementById("detailDescription").textContent = activeProduct.description;
      detailSpecs.innerHTML = activeProduct.specs.map(([label, value]) => `<div class="detail-spec"><span>${label}</span><strong>${value}</strong></div>`).join("");
      detailNote.textContent = activeProduct.name === "SM-02" ? "Thông số theo tài liệu sản phẩm đã cung cấp." : "Thông số kỹ thuật chi tiết sẽ được SOMAS tư vấn theo phiên bản sản phẩm.";
      thumbnailRow.innerHTML = activeProduct.images.map((src, index) => `<button class="thumbnail" type="button" aria-label="Xem ảnh ${index + 1}"><img src="${src}" alt=""></button>`).join("");
      [...thumbnailRow.children].forEach((thumb, index) => thumb.addEventListener("click", () => showProductImage(index)));
      const hasGallery = activeProduct.images.length > 1;
      galleryPrev.hidden = !hasGallery;
      galleryNext.hidden = !hasGallery;
      thumbnailRow.hidden = !hasGallery;
      productModal.classList.add("open");
      document.body.classList.add("modal-open");
      showProductImage(0);
      productModal.querySelector(".close-modal").focus();
    };

    const closeProductModal = () => {
      productModal.classList.remove("open");
      document.body.classList.remove("modal-open");
      activeProduct = null;
      setZoom(1);
    };

    document.querySelectorAll("[data-product]").forEach((card) => {
      card.addEventListener("click", () => openProductModal(card.dataset.product));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProductModal(card.dataset.product);
        }
      });
    });
    galleryPrev.addEventListener("click", () => showProductImage(activeImage - 1));
    galleryNext.addEventListener("click", () => showProductImage(activeImage + 1));
    document.getElementById("zoomIn").addEventListener("click", () => setZoom(zoom + .25));
    document.getElementById("zoomOut").addEventListener("click", () => setZoom(zoom - .25));
    document.getElementById("zoomReset").addEventListener("click", () => setZoom(1));
    document.getElementById("zoomStage").addEventListener("wheel", (event) => {
      if (!productModal.classList.contains("open")) return;
      event.preventDefault();
      setZoom(zoom + (event.deltaY < 0 ? .15 : -.15));
    }, { passive: false });
    productModal.querySelector(".close-modal").addEventListener("click", closeProductModal);
    productModal.addEventListener("click", (event) => { if (event.target === productModal) closeProductModal(); });

    const reviewViewport = document.getElementById("reviewViewport");
    const reviewCards = [...reviewViewport.querySelectorAll(".review")];
    const reviewDots = document.getElementById("reviewDots");
    const reviewPrev = document.getElementById("reviewPrev");
    const reviewNext = document.getElementById("reviewNext");
    let activeReview = 0;
    let reviewTimer = 0;

    reviewCards.forEach((card, index) => {
      const dot = document.createElement("button");
      dot.className = "review-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Xem đánh giá ${index + 1}`);
      dot.addEventListener("click", () => goToReview(index));
      reviewDots.appendChild(dot);
    });

    const reviewStep = () => {
      const first = reviewCards[0];
      if (!first) return 1;
      return first.getBoundingClientRect().width + parseFloat(getComputedStyle(first.parentElement).gap || 0);
    };

    const updateReviewControls = (index) => {
      activeReview = Math.max(0, Math.min(index, reviewCards.length - 1));
      [...reviewDots.children].forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === activeReview));
      reviewPrev.disabled = activeReview === 0;
      reviewNext.disabled = activeReview === reviewCards.length - 1;
    };

    const goToReview = (index, behavior = "smooth") => {
      const nextIndex = Math.max(0, Math.min(index, reviewCards.length - 1));
      reviewViewport.scrollTo({ left: reviewStep() * nextIndex, behavior });
      updateReviewControls(nextIndex);
    };

    const restartReviewAutoplay = () => {
      window.clearInterval(reviewTimer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      reviewTimer = window.setInterval(() => {
        const next = activeReview >= reviewCards.length - 1 ? 0 : activeReview + 1;
        goToReview(next);
      }, 5600);
    };

    let reviewScrollFrame = 0;
    reviewViewport.addEventListener("scroll", () => {
      if (reviewScrollFrame) return;
      reviewScrollFrame = requestAnimationFrame(() => {
        updateReviewControls(Math.round(reviewViewport.scrollLeft / reviewStep()));
        reviewScrollFrame = 0;
      });
    }, { passive: true });
    reviewViewport.addEventListener("pointerdown", () => window.clearInterval(reviewTimer), { passive: true });
    reviewViewport.addEventListener("pointerup", restartReviewAutoplay, { passive: true });
    reviewViewport.addEventListener("mouseenter", () => window.clearInterval(reviewTimer));
    reviewViewport.addEventListener("mouseleave", restartReviewAutoplay);
    reviewViewport.addEventListener("focusin", () => window.clearInterval(reviewTimer));
    reviewViewport.addEventListener("focusout", restartReviewAutoplay);
    reviewViewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToReview(activeReview - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToReview(activeReview + 1);
      }
    });
    reviewPrev.addEventListener("click", () => { goToReview(activeReview - 1); restartReviewAutoplay(); });
    reviewNext.addEventListener("click", () => { goToReview(activeReview + 1); restartReviewAutoplay(); });
    window.addEventListener("resize", () => goToReview(activeReview, "auto"));
    updateReviewControls(0);
    restartReviewAutoplay();

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal();
        closeProductModal();
      }
      if (!productModal.classList.contains("open")) return;
      if (event.key === "ArrowLeft") showProductImage(activeImage - 1);
      if (event.key === "ArrowRight") showProductImage(activeImage + 1);
      if (event.key === "+" || event.key === "=") setZoom(zoom + .25);
      if (event.key === "-") setZoom(zoom - .25);
      if (event.key === "0") setZoom(1);
    });
