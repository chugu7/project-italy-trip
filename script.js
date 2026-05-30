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
// 2. უკანა ფონის და დროშების ეფექტები (Hover + Click მობილურისთვის)
// ========================================
const specialDays = document.querySelectorAll('.special-day');
const body = document.body;

// საწყისი იტალიის დროშის გრადიენტი
const defaultBg = 'linear-gradient(135deg, rgba(46, 204, 113, 0.70) 0%, rgba(255, 255, 255, 0.70) 50%, rgba(231, 76, 60, 0.70) 100%)';

// შენი ლოკალური ფოტოების ბაზა
const bgImages = {
    'yerevan': 'url("img/yerevan.png")',
    'milan': 'url("img/milan.jpg")',
    'como': 'url("img/como.jpeg")',
    'florence': 'url("img/florence.jpg")',
    'pisa': 'url("img/pizza.jpeg")',
    'rome': 'url("img/rome.jpg")',
    'rome-kutaisi': 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1920")'
};

// ფუნქცია, რომელიც რთავს ფოტოს და დროშის ფერს (გამოიყენება Hover-ზეც და Click-ზეც)
function activateDay(day) {
    const bgKey = day.getAttribute('data-bg');
    
    // 1. ვცვლით ფონის სურათს
    if (bgImages[bgKey]) {
        body.style.background = bgImages[bgKey];
        body.style.backgroundSize = 'cover';
        body.style.backgroundPosition = 'center';
    }

    // 2. ჯერ ყველა დღეს მოვაშოროთ ძველი აქტიური კლასები
    specialDays.forEach(d => d.classList.remove('active-yerevan', 'active-italy', 'active-end'));

    // 3. მივანიჭოთ ახალი სწორი დროშის კლასი
    if (bgKey === 'yerevan') {
        day.classList.add('active-yerevan');
    } else if (bgKey === 'rome-kutaisi') {
        day.classList.add('active-end');
    } else {
        day.classList.add('active-italy');
    }
}

// ფუნქცია, რომელიც ყველაფერს საწყის იერზე აბრუნებს
function resetAll() {
    body.style.background = defaultBg;
    specialDays.forEach(d => d.classList.remove('active-yerevan', 'active-italy', 'active-end'));
}

// ვადებთ ივენთებს თითოეულ დღეს
specialDays.forEach(day => {
    // 💻 კომპიუტერისთვის (Hover ეფექტები)
    day.addEventListener('mouseenter', () => activateDay(day));
    day.addEventListener('mouseleave', resetAll);

    // 📱 მობილურისთვის (Touch/Click ეფექტი)
    day.addEventListener('click', (e) => {
        e.stopPropagation(); // ხელს უშლის კლიკის "გავრცელებას" ეკრანზე
        activateDay(day);
    });
});

// თუ მობილურზე კალენდრის ან რიცხვის გარეთ სადმე თავისუფალ ადგილას დააჭერს თითს, ფონი დაბრუნდეს საწყისზე
document.addEventListener('click', resetAll);