// =======================================
// 1. უკუმთვლელი ტაიმერი (Countdown)
// ========================================
const tripDate = new Date("September 26, 2026 00:00:00").getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const difference = tripDate - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (document.getElementById("days")) {
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    }

    if(difference < 0) {
        clearInterval(countdown);
        if (document.getElementById("timer")) {
            document.getElementById("timer").innerHTML = "დროა! იტალია გველოდება! ✈️";
        }
    }
}, 1000);


// ========================================
// 2. უკანა ფონის და დროშების ეფექტები (Hover)
// ========================================
const specialDays = document.querySelectorAll('.special-day');
const body = document.body;

// საწყისი იტალიის დროშის გრადიენტი
const defaultBg = 'linear-gradient(135deg, rgba(46, 204, 113, 0.70) 0%, rgba(255, 255, 255, 0.70) 50%, rgba(231, 76, 60, 0.70) 100%)';

// 100%-ით მომუშავე და შემოწმებული ონლაინ ფოტოები
const bgImages = {
    'yerevan': 'url("img/yerevan.png")',
    'milan': 'url("img/milan.jpg")',
    'como': 'url("img/como.jpeg")',
    'florence': 'url("img/florence.jpg")',
    'pisa': 'url("img/pizza.jpeg")',
    'rome': 'url("img/rome.jpg")',
    'rome-kutaisi': 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1920")'
};

specialDays.forEach(day => {
    // მაუსის მიტანა
    day.addEventListener('mouseenter', () => {
        const bgKey = day.getAttribute('data-bg');
        
        // 1. ფონის სურათის შეცვლა
        if (bgImages[bgKey]) {
            body.style.background = bgImages[bgKey];
            body.style.backgroundSize = 'cover';
            body.style.backgroundPosition = 'center';
        }

        // 2. ღილაკისთვის სწორი დროშის კლასის მინიჭება
        if (bgKey === 'yerevan') {
            day.classList.add('active-yerevan'); // სომხეთი 26 სექტემბერს
        } else if (bgKey === 'rome-kutaisi') {
            day.classList.add('active-end'); // საქართველო 5 ოქტომბერს
        } else {
            day.classList.add('active-italy'); // იტალია ყველა სხვა საგზაურო დღეს (სექტემბერშიც და ოქტომბერშიც!)
        }
    });

    // მაუსის მოცილება
    day.addEventListener('mouseleave', () => {
        // ბრუნდება საწყისი იტალიის გრადიენტი ფონზე
        body.style.background = defaultBg;
        // ღილაკს მოეხსნება დროშის ფერები და უბრუნდება ძველი შავი კანტი
        day.classList.remove('active-yerevan', 'active-italy', 'active-end');
    });
});