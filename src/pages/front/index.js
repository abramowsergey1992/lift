import AOS from 'aos';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import 'aos/dist/aos.css';
import JustValidate from 'just-validate';
import IMask from 'imask';
import Lenis from 'lenis';

let slideUp = (target, duration = 500) => {

	target.style.transitionProperty = 'height, margin, padding';
	target.style.transitionDuration = duration + 'ms';
	target.style.boxSizing = 'border-box';
	target.style.height = target.offsetHeight + 'px';
	target.offsetHeight;
	target.style.overflow = 'hidden';
	target.style.height = 0;
	target.style.paddingTop = 0;
	target.style.paddingBottom = 0;
	target.style.marginTop = 0;
	target.style.marginBottom = 0;
	window.setTimeout(() => {
		target.style.display = 'none';
		target.style.removeProperty('height');
		target.style.removeProperty('padding-top');
		target.style.removeProperty('padding-bottom');
		target.style.removeProperty('margin-top');
		target.style.removeProperty('margin-bottom');
		target.style.removeProperty('overflow');
		target.style.removeProperty('transition-duration');
		target.style.removeProperty('transition-property');
		//alert("!");
	}, duration);
}

/* SLIDE DOWN */
let slideDown = (target, duration = 500) => {

	target.style.removeProperty('display');
	let display = window.getComputedStyle(target).display;
	if (display === 'none') display = 'block';
	target.style.display = display;
	let height = target.offsetHeight;
	target.style.overflow = 'hidden';
	target.style.height = 0;
	target.style.paddingTop = 0;
	target.style.paddingBottom = 0;
	target.style.marginTop = 0;
	target.style.marginBottom = 0;
	target.offsetHeight;
	target.style.boxSizing = 'border-box';
	target.style.transitionProperty = "height, margin, padding";
	target.style.transitionDuration = duration + 'ms';
	target.style.height = height + 'px';
	target.style.removeProperty('padding-top');
	target.style.removeProperty('padding-bottom');
	target.style.removeProperty('margin-top');
	target.style.removeProperty('margin-bottom');
	window.setTimeout(() => {
		target.style.removeProperty('height');
		target.style.removeProperty('overflow');
		target.style.removeProperty('transition-duration');
		target.style.removeProperty('transition-property');
	}, duration);
}

/* TOOGLE */
var slideToggle = (target, duration = 500) => {
	if (window.getComputedStyle(target).display === 'none') {
		return slideDown(target, duration);
	} else {
		return slideUp(target, duration);
	}
}

const lenis = new Lenis({
	duration: 1.2, // Длительность скролла
	easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Плавность
	smooth: true,
});
function raf(time) {
	lenis.raf(time);
	AOS.refresh();
	requestAnimationFrame(raf);
}
function updateHeaderOnScroll() {
	const header = document.querySelector('.header');

	if (window.scrollY > 60) {
		header.classList.add('_scrolled');
	} else {
		header.classList.remove('_scrolled');
	}
}

lenis.on('scroll', updateHeaderOnScroll);

requestAnimationFrame(raf);
AOS.init({
	once: true
});
document.addEventListener('DOMContentLoaded', function () {

	document.querySelectorAll('.text-toggle').forEach(container => {
		const hrElement = container.querySelector('hr');

		if (hrElement) {
			const elements = container.children;
			const elementsToHide = [];
			let startHiding = false;

			for (let i = 0; i < elements.length; i++) {
				if (startHiding) {
					elementsToHide.push(elements[i]);
				}
				if (elements[i] === hrElement) {
					startHiding = true;
				}
			}

			if (elementsToHide.length > 0) {
				elementsToHide.forEach(el => {
					el.style.display = 'none';
				});

				const toggleButton = document.createElement('button');
				toggleButton.textContent = 'Подробнее';
				toggleButton.classList.add('text-toggle__btn');
				container.insertAdjacentElement('beforeend', toggleButton);

				let isHidden = true;

				toggleButton.addEventListener('click', function () {

					elementsToHide.forEach(el => {
						el.style.display = isHidden ? '' : 'none';
					});

					toggleButton.textContent = isHidden ? 'Скрыть' : 'Подробнее';
					isHidden = !isHidden;
					if (isHidden) {
						container.classList.remove('_open')
					} else {
						container.classList.add('_open')
					}
				});
			}
		}
	});

	document.querySelectorAll('.faq-item').forEach((faq) => {
		const head = faq.querySelector('.faq-item__head')
		const body = faq.querySelector('.faq-item__body')
		let visble = false;
		head.addEventListener('click', () => {
			if (visble) {
				slideUp(body)
				faq.classList.remove('_open')
			} else {
				slideDown(body)
				faq.classList.add('_open')
			}
			visble = !visble;
		})
	})
	document.querySelectorAll('.step').forEach((step) => {
		const head = step.querySelector('.step__head')
		const body = step.querySelector('.step__body')
		let visble = false;
		head.addEventListener('click', () => {
			if (visble) {
				slideUp(body)
				step.classList.remove('_open')
			} else {
				slideDown(body)
				step.classList.add('_open')
			}
			visble = !visble;
		})
	})
	document.querySelectorAll('.popup-catalog').forEach((wrap) => {
		const swiper = new Swiper(wrap.querySelector('.popup-catalog__swiper'), {
			speed: 400,
			slidesPerView: 1,
			spaceBetween: 28,
			navigation: {
				nextEl: wrap.querySelector('.popup-catalog__next'),
				prevEl: wrap.querySelector('.popup-catalog__prev'),
			},
			pagination: {
				el: wrap.querySelector('.popup-catalog__dotted'),
				type: 'bullets',
			},
		});
	})
	document.querySelectorAll('.partners').forEach((wrap) => {
		const swiper = new Swiper(wrap.querySelector('.partners__slider'), {
			speed: 400,
			slidesPerView: 'auto',
			spaceBetween: 28,
			navigation: {
				nextEl: wrap.querySelector('.partners__next'),
				prevEl: wrap.querySelector('.partners__prev'),
			},
		});
	})
	document.querySelectorAll('.catalog__swiper').forEach((wrap) => {
		const swiper = new Swiper(wrap, {
			speed: 400,
			slidesPerView: '1',
			spaceBetween: 10,
		});
	})
	document.querySelectorAll('.examples__swiper').forEach((wrap) => {
		const swiper = new Swiper(wrap, {
			speed: 400,
			slidesPerView: '1',
			spaceBetween: 10,
		});
	})


	document.querySelectorAll('._mask-phone').forEach((inpt) => {
		IMask(inpt,
			{
				mask: '+{7}(000)000-00-00'
			})
	})
	document.querySelectorAll('.form').forEach((wrap) => {
		const form = wrap.querySelector('form');
		const submitButton = form.querySelector('.form__sbmt');
		const originalButtonText = submitButton.textContent;
		const validation = new JustValidate(form, {
			errorFieldCssClass: 'is-invalid',
			errorLabelStyle: {
				color: '#ff0000',
				fontSize: '12px',
				marginTop: '5px'
			},
			focusInvalidField: false,
			lockForm: true,
		});
		validation.addField('[name="name"]', [
			{
				rule: 'required',
				errorMessage: 'Введите имя',
			},
			{
				rule: 'minLength',
				value: 2,
				errorMessage: 'Минимум 2 символа',
			},
			{
				rule: 'maxLength',
				value: 50,
				errorMessage: 'Максимум 50 символов',
			},
		])
			.addField('[name="company"]', [
				{
					rule: 'maxLength',
					value: 100,
					errorMessage: 'Максимум 100 символов',
				},
			])
			.addField('[name="phone"]', [
				{
					rule: 'required',
					errorMessage: 'Введите телефон',
				},
				{
					validator: (value) => {
						const phoneDigits = value.replace(/\D/g, '');
						return phoneDigits.length === 11; // +7 и 10 цифр
					},
					errorMessage: 'Введите полный номер телефона',
				},
			])
			.addField('[name="email"]', [
				{
					rule: 'required',
					errorMessage: 'Введите email',
				},
				{
					rule: 'email',
					errorMessage: 'Введите корректный email',
				},
			])
			.addField('[name="comment"]', [
				{
					rule: 'maxLength',
					value: 500,
					errorMessage: 'Максимум 500 символов',
				},
			]);
		validation.onSuccess(async (event) => {

			event.preventDefault();
			submitButton.disabled = true;


			const formData = new FormData(form);

			try {
				const response = await fetch(form.action, {
					method: form.method.toUpperCase(),
					body: formData,
					headers: {

					}
				});

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const result = await response.json();

				submitButton.textContent = 'Отправлено...';
				console.log('Форма успешно отправлена:', result);



			} catch (error) {
				console.error('Ошибка при отправке формы:', error);

				submitButton.disabled = false;
				submitButton.textContent = originalButtonText;
				return;
			}

			setTimeout(() => {
				form.reset();

				form.querySelectorAll('.is-invalid').forEach(el => {
					el.classList.remove('is-invalid');
				});

				form.querySelectorAll('.just-validate-error-label').forEach(el => {
					el.remove();
				});

				submitButton.disabled = false;
				submitButton.textContent = originalButtonText;
			}, 5000);
		});
	})

	document.querySelectorAll('[data-popup]').forEach((link) => {
		link.addEventListener('click', () => {
			const popup = document.querySelector(link.dataset.popup);
			if (popup) {
				popup.classList.add('_display');
				setTimeout(() => {
					popup.classList.add('_animate');
				}, 30)
			}
		})
	})
	document.querySelectorAll('.popup__overlay,.popup__close').forEach((link) => {
		link.addEventListener('click', () => {
			const popup = link.closest('.popup');
			if (popup) {
				popup.classList.remove('_animate');
				setTimeout(() => {
					popup.classList.remove('_display');
				}, 400)
			}
		})
	})
});


document.querySelector('.header__burger').addEventListener('click',()=>{
	const mobmenu = document.querySelector('.mobmenu')
	mobmenu.classList.add('_display')
	setTimeout(()=>{
		mobmenu.classList.add('_animate')
	},30)
})

document.querySelectorAll('.mobmenu__close , .mobmenu__overlay').forEach((item)=>{
	item.addEventListener('click',()=>{
		const mobmenu = document.querySelector('.mobmenu')
		mobmenu.classList.remove('_animate')
		setTimeout(()=>{
			mobmenu.classList.remove('_display')
		},500)
	})
})