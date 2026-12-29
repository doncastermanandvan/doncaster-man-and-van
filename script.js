"use strict";
const button = document.querySelector(".mobile-toggle");
const menu = document.getElementById("mobile-nav");
function closeMenu(){if(!button || !menu)return;menu.hidden=true;button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open menu");}
if(button && menu){button.addEventListener("click",()=>{const opening=menu.hidden;menu.hidden=!opening;button.setAttribute("aria-expanded",String(opening));button.setAttribute("aria-label",opening?"Close menu":"Open menu");});menu.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});}

const subject = document.getElementById("enquiry-subject");
const form = document.querySelector(".whatsapp-form");
function updateMessage(){
 if(!form || !subject)return;
 const value=id=>document.getElementById(id).value.trim();
 form.querySelector('[name="text"]').value=["Hi, I would like a quote for "+subject.value.trim()+".",value("quote-name")?"Name: "+value("quote-name"):"","Postcode: "+value("quote-postcode"),"Job details: "+value("quote-details"),value("quote-date")?"Preferred date: "+value("quote-date"):""].filter(Boolean).join("\n");
}
document.querySelectorAll("[data-service]").forEach(link=>link.addEventListener("click",()=>{if(subject){subject.value=link.getAttribute("data-service") || "General enquiry";updateMessage();}}));
if(form){form.addEventListener("input",updateMessage);form.addEventListener("submit",updateMessage);}
