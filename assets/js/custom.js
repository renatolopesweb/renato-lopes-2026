const flagPt = document.querySelector('.flag-pt');
const flagEn = document.querySelector('.flag-en');
const flagEs = document.querySelector('.flag-es');

const descriptionSection = document.querySelector('.description-text');
const descriptionPt = `Olá! Meu nome é <strong>Renato Lopes</strong>, profissional da Web especialista em plataformas CMS, desenvolvimento Front-End e Design (UX/UI).<br> Atuo na Criação de Websites, Portais Corporativos e Aplicações Web.`;
const descriptionEn = `Hello! My name is <strong>Renato Lopes</strong>, a Web professional specializing in CMS platforms, Front-End development, and Design (UX/UI). I work on the Creation of Websites, Corporate Portals, and Web Applications.`;
const descriptionEs = `¡Hola! Mi nombre es <strong>Renato Lopes</strong>, profesional de la Web especializado en plataformas CMS, desarrollo Front-End y Diseño (UX/UI). Trabajo en la Creación de Sitios Web, Portales Corporativos y Aplicaciones Web.`;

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