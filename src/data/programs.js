import { Heart, BookOpen, Leaf, Feather, TrendingUp, Briefcase } from 'lucide-react'
import seva from '../assets/programs/seva.jpg'
import bach from '../assets/programs/bach.jpg'
import jeev from '../assets/programs/jeev.jpg'
import udaan from '../assets/programs/udaan.jpg'
import prakriti from '../assets/programs/prakriti.jpg'
import vikas from '../assets/programs/vikas.jpg'

export const programs = [
  { id:'dignity',   title:'Dignity Kits',          icon:Heart,      color:'bg-red-50 text-red-600',     raised:85000, goal:100000, beneficiaries:12000, img:seva,     desc:'Free sanitary pads and dignity kits for women and girls in slums, villages, and low-income communities.' },
  { id:'hygiene',   title:'Menstrual Health',      icon:BookOpen,   color:'bg-blue-50 text-blue-600',    raised:62000, goal:80000,  beneficiaries:5000,  img:bach,     desc:'Workshops that break period stigma and teach safe menstrual hygiene practices with dignity and care.' },
  { id:'crisis',    title:'Crisis Support',        icon:Feather,    color:'bg-green-50 text-green-600',  raised:40000, goal:60000,  beneficiaries:800,   img:jeev,     desc:'Immediate support, referrals, and resources for women navigating domestic, financial, or social crisis.' },
  { id:'livelihood',title:'Livelihood Training',   icon:TrendingUp, color:'bg-purple-50 text-purple-600', raised:55000, goal:75000,  beneficiaries:3000,  img:udaan,    desc:'Vocational training and confidence-building programs that help women move toward financial independence.' },
  { id:'education', title:'Girls Education',       icon:Leaf,       color:'bg-teal-50 text-teal-600',    raised:30000, goal:50000,  beneficiaries:2000,  img:prakriti, desc:'Educational support for young girls so financial distress and period poverty do not push them out of school.' },
  { id:'advocacy',  title:'Gender Equity Advocacy',icon:Briefcase,  color:'bg-amber-50 text-amber-600',  raised:48000, goal:65000,  beneficiaries:1500,  img:vikas,    desc:'Awareness campaigns that challenge gender discrimination and build public support for women rights.' },
]
