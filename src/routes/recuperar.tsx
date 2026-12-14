import { createFileRoute } from '@tanstack/react-router';
import { Account } from '../features/auth/account';
export const Route=createFileRoute('/recuperar')({head:()=>({meta:[{title:'Recuperar senha — Rabiscaê!'},{name:'description',content:'Conta opcional e simulada do Rabiscaê!'},{property:'og:title',content:'Recuperar senha — Rabiscaê!'},{property:'og:description',content:'Conta fictícia, sem autenticação real.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Account mode="recovery"/>;}
