// ハンバーガーメニュー
$(function () {
    $('.gnav_btn').click(function () {
        $(this).toggleClass('open');
        $('.gnav_menu').toggleClass('open');
    })

    $('.gnav_menu ul a').click(function () {

        $('gnav_btn').removeClass('open');
        $('gnav_menu').removeClass('open');
    })
})

//下からふわっと出てくる
$(function () {
    $(window).on('load scroll', function () {
        $('.animation').each(function () {
            //ターゲットの位置を取得
            var target = $(this).offset().top;
            //スクロール量を取得
            var scroll = $(window).scrollTop();
            //ウィンドウの高さを取得
            var height = $(window).height();
            //ターゲットまでスクロールするとフェードインする
            if (scroll > target - height) {
                //クラスを付与
                $(this).addClass('active');
            }
        });
    });
});



//左から流れる文字
document.addEventListener("DOMContentLoaded", () => {
    const animationTargetElements = document.querySelectorAll(".textanimation");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const targetElement = entry.target;
                    const texts = targetElement.textContent; // 元のテキストを取得
                    const textsArray = []; // テキストを格納する配列
                    targetElement.textContent = ""; // 元の内容をクリア
                    // 文字ごとにHTML要素を作成
                    for (let j = 0; j < texts.split("").length; j++) {
                        textsArray.push(
                            `<span><span style="animation-delay: ${j * 0.3}s">${texts.split("")[j]}</span></span>`
                        );
                    }
                    // 作成したHTMLをDOMに挿入
                    for (let k = 0; k < textsArray.length; k++) {
                        targetElement.innerHTML += textsArray[k];
                    }
                    // 一度アニメーションが始まった要素は監視対象から外す
                    observer.unobserve(targetElement);
                }
            });
        },
        {
            root: null, // ビューポートを基準に
            threshold: 0.1, // 少しでも見えたらトリガー
        }
    );
    // 各要素を監視
    animationTargetElements.forEach((el) => observer.observe(el));
});




// トップに戻るボタン
window.addEventListener('scroll', () => {
    const pageTop = document.getElementById('backToTop'); // IDを取得
    if (window.scrollY >= 400) { // 上から400px以上スクロールしたら
        pageTop.querySelector('a').classList.add('fadein'); // aタグにfadeinクラスを追加
    } else {
        pageTop.querySelector('a').classList.remove('fadein'); // aタグからfadeinクラスを削除
    }
});
