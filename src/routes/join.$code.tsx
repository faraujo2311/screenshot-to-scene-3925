import { createFileRoute } from '@tanstack/react-router';
import { Join } from './entrar';
export const Route=createFileRoute('/join/$code')({head:()=>({meta:[{title:'Convite local — Rabiscaê!'},{name:'description',content:'Convite da demonstração local do Rabiscaê!'},{property:'og:title',content:'Convite para rabiscar'},{property:'og:description',content:'Demonstração local, sem conexão entre navegadores.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Join});
