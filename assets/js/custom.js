const flagPt = document.querySelector('.flag-pt');
const flagEn = document.querySelector('.flag-en');
const flagEs = document.querySelector('.flag-es');

const descriptionSection = document.querySelector('.description-text');
const descriptionPt = `Olá! Meu nome é <strong>Renato Lopes</strong>, tenho experiência em gestão de conteúdo web para plataformas CMS, desenvolvimento front-end e UX/UI. Atuo na criação e evolução de websites, portais corporativos e aplicações web.`;
const descriptionEn = `Hello! My name is <strong>Renato Lopes</strong>. I have experience in web content management through CMS platforms, front-end development, and UX/UI. I work on the creation and evolution of websites, corporate portals, and web applications.`;
const descriptionEs = `¡Hola! Mi nombre es <strong>Renato Lopes</strong>. Tengo experiencia en gestión de contenido web mediante CMS, desarrollo front-end y UX/UI. Me dedico a la creación y evolución de sitios web, portales corporativos y aplicaciones web.`;

const LangContact = document.querySelector('.language-contact');
const LangContactPt = `Contato`;
const LangContactEn = `Contact `;
const LangContactEs = `Contacto `;

const LangResume = document.querySelector('.language-resume');
const LangResumePt = `Currículo`;
const LangResumeEn = `Resume (pt-br) `;
const LangResumeEs = `Currículum (pt-br) `;


flagPt.addEventListener('click', (e) => {
  e.preventDefault();
  descriptionSection.innerHTML = descriptionPt;
   LangContact.innerHTML = LangContactPt;
   LangResume.innerHTML = LangResumePt;
});
flagEn.addEventListener('click', (e) => {
  e.preventDefault();
  descriptionSection.innerHTML = descriptionEn;
   LangContact.innerHTML = LangContactEn;
   LangResume.innerHTML = LangResumeEn;
});
flagEs.addEventListener('click', (e) => {
  e.preventDefault();
  descriptionSection.innerHTML = descriptionEs;
   LangContact.innerHTML = LangContactEs;
   LangResume.innerHTML = LangResumeEs;
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".make3D").forEach((currentItem) => {
    const clones = parseInt(
      currentItem.getAttribute("data-clones"),
      10
    );

    const firstText = currentItem.querySelector(".text");

    for (let i = 0; i < clones; i++) {
      currentItem.appendChild(
        firstText.cloneNode(true)
      );
    }
  });
});
const lenis = new Lenis({
  duration: 1.4,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);