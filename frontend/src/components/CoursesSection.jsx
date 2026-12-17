'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, BookOpen, X } from 'lucide-react';

const courses = [
  {
    id: 'integrated-schooling',
    name: 'Plus One & Plus Two Integrated Schooling',
    category: 'Regular Program',
    badge: 'Integrated Schooling',
    timing: 'Mon – Fri • 9:00 AM – 4:00 PM',
    desc: 'ഹയർ സെക്കൻഡറി സ്കൂൾ പഠനവും മത്സരപ്പരീക്ഷാ (Entrance) പരിശീലനവും ഒരൊറ്റ കുടക്കീഴിൽ ഒരുമിച്ച് ലഭിക്കുന്ന ആറ്റത്തിന്റെ റെഗുലർ ഇന്റഗ്രേറ്റഡ് സ്കൂളിംഗ് പ്രോഗ്രാമാണ് ഇത്. തിങ്കൾ മുതൽ വെള്ളി വരെ രാവിലെ 9:00 മുതൽ വൈകുന്നേരം 4:00 വരെയാണ് ക്ലാസുകൾ നടക്കുന്നത്.',
    highlights: [
      'സമഗ്രമായ NCERT & Entrance പരിശീലനം',
      'NEET / JEE പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ',
      'തുടർച്ചയായ മൂല്യനിർണ്ണയവും ടെസ്റ്റ് സീരീസും & ഹോസ്റ്റൽ സൗകര്യം',
    ],
    sections: [
      {
        heading: 'പ്രധാന സവിശേഷതകൾ',
        points: [
          'സമഗ്രമായ NCERT & Entrance പരിശീലനം: ഓരോ പാഠഭാഗത്തിന്റെയും NCERT ആശയങ്ങൾ പൂർണ്ണമായി ഉൾപ്പെടുത്തിക്കൊണ്ട്, എൻട്രൻസ് പരീക്ഷകളിൽ വരുന്ന എല്ലാ മോഡൽ ചോദ്യങ്ങളും പഠിപ്പിക്കുകയും ക്ലാസ്സിൽ വിശദമായി ചർച്ച ചെയ്യുകയും ചെയ്യുന്നു.',
          'പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ: NEET ലക്ഷ്യമിടുന്ന വിദ്യാർത്ഥികൾക്ക് NEET-അധിഷ്ഠിത സ്റ്റഡി മെറ്റീരിയലുകളും, JEE ലക്ഷ്യമിടുന്നവർക്ക് JEE സ്റ്റഡി മെറ്റീരിയലുകളും നൽകുന്നു.',
          'തുടർച്ചയായ മൂല്യനിർണ്ണയവും ടെസ്റ്റ് സീരീസും: ഓരോ ചാപ്റ്റർ പൂർത്തിയാകുമ്പോഴും ഡിസ്ക്രിപ്റ്റീവ് പരീക്ഷകളും എൻട്രൻസ് മാതൃകയിലുള്ള പരീക്ഷകളും നടത്തുന്നു. നിശ്ചിത ചാപ്റ്ററുകൾ കഴിയുമ്പോൾ ടേം പരീക്ഷകളും, ഒബ്ജക്റ്റീവ് NEET/JEE മോഡൽ പരീക്ഷകളും ടെസ്റ്റ് സീരീസുകളും ഉണ്ടായിരിക്കും.',
          'പരിചയസമ്പന്നരായ അധ്യാപകർ: കേരളത്തിലെ പ്രമുഖ എൻട്രൻസ് പരിശീലന രംഗത്ത് വർഷങ്ങളുടെ അനുഭവസമ്പത്തുള്ള പ്രഗത്ഭരായ അധ്യാപകരാണ് ക്ലാസുകൾ നയിക്കുന്നത്.',
          'അച്ചടക്കവും സമയലാഭവും: കർശനമായ അച്ചടക്കത്തോടെയുള്ള പഠനാന്തരീക്ഷം ഉറപ്പാക്കുന്നു. ഇതിലൂടെ ശനി, ഞായർ ദിവസങ്ങളിലോ മറ്റു സമയങ്ങളിലോ പാരലൽ എൻട്രൻസ് കോച്ചിംഗിന്റെയോ അധിക ട്യൂഷന്റെയോ ആവശ്യം വിദ്യാർത്ഥികൾക്ക് വരുന്നില്ല.',
          'ഹോസ്റ്റൽ സൗകര്യം: ആവശ്യമുള്ള വിദ്യാർത്ഥികൾക്ക് ഹോസ്റ്റൽ സൗകര്യം ലഭ്യമാണ്.',
        ],
      },
      {
        heading: 'അഡ്മിഷനും സ്കോളർഷിപ്പും',
        points: [
          'പത്താം ക്ലാസ് പരീക്ഷാ മാർക്കുകളുടെയും ആറ്റം ടാലന്റ് സെർച്ച് എക്സാമിന്റെയും (Atom Talent Search Exam) അടിസ്ഥാനത്തിലാണ് അഡ്മിഷൻ. SSLC അല്ലെങ്കിൽ CBSE പരീക്ഷകളിലും ആറ്റം ടാലന്റ് സെർച്ച് പരീക്ഷയിലും മികച്ച വിജയം നേടുന്ന വിദ്യാർത്ഥികൾക്ക് ഫീസിൽ ആകർഷകമായ സ്കോളർഷിപ്പ് ഇളവുകൾ ലഭിക്കുന്നതാണ്.',
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'entrance-tuition',
    name: '+1 & +2 Entrance Oriented Science Tuition Classes',
    category: 'School + Entrance',
    badge: 'Morning & Holiday',
    timing: 'Morning (7:15–8:30 AM) / Holiday (8:30 AM–4:30 PM)',
    desc: 'സാധാരണ ഗവൺമെന്റ്, എയ്ഡഡ്, അല്ലെങ്കിൽ പ്രൈവറ്റ് സ്കൂളുകളിൽ പഠിക്കുന്ന വിദ്യാർത്ഥികൾക്ക് അവരുടെ നിലവിലുള്ള സ്കൂൾ പഠനത്തോടൊപ്പം ബോർഡ് പരീക്ഷകൾക്കും (Board Exams) എൻട്രൻസ് പരീക്ഷകൾക്കും ഒരുപോലെ മികച്ച തയ്യാറെടുപ്പ് നടത്താൻ സഹായിക്കുന്ന പ്രത്യേക ട്യൂഷൻ പ്രോഗ്രാമാണിത്.',
    highlights: [
      'മോർണിംഗ് ബാച്ച് & ഹോളിഡേ ബാച്ച് സൗകര്യം',
      'ബോർഡ് & എൻട്രൻസ് പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ',
      'കൃത്യസമയത്തുള്ള പോർഷൻ കംപ്ലീഷനും റിവിഷനും',
    ],
    sections: [
      {
        heading: 'ബാച്ചുകളും സമയക്രമവും',
        points: [
          'മോർണിംഗ് ബാച്ച് (Morning Batch): സ്കൂൾ പ്രവർത്തി ദിവസങ്ങളിൽ രാവിലെ 7:15 മുതൽ 8:30 വരെയും, ശനിയാഴ്ചകളിൽ രാവിലെ മുതൽ വൈകുന്നേരം വരെയും ക്ലാസുകൾ ഉണ്ടായിരിക്കും.',
          'ഹോളിഡേ ബാച്ച് (Holiday Batch): ശനി, ഞായർ ദിവസങ്ങളിലും മറ്റ് പൊതുഅവധി ദിവസങ്ങളിലും രാവിലെ 8:30 മുതൽ വൈകുന്നേരം 4:30 വരെയാണ് ക്ലാസുകൾ നടക്കുന്നത്.',
        ],
      },
      {
        heading: 'പ്രധാന സവിശേഷതകൾ',
        points: [
          'മികച്ച അധ്യാപകരുടെ സേവനം: കേരളത്തിലെ പ്രശസ്തരായ എൻട്രൻസ് കോച്ചിംഗ് അധ്യാപകരാണ് ക്ലാസുകൾ നയിക്കുന്നത്. കൂടാതെ, പ്ലസ് ടുവിന് ശേഷം NEET, JEE തുടങ്ങിയ മത്സരപ്പരീക്ഷകൾക്ക് ഒരു വർഷം തയ്യാറെടുക്കുന്ന ആറ്റത്തിലെ റിപ്പീറ്റേഴ്സ് ബാച്ചിന് (Repeaters Batch) ക്ലാസെടുക്കുന്ന വിദഗ്ദ്ധരായ അധ്യാപകരുടെ ക്ലാസുകളും ട്യൂഷൻ ബാച്ച് വിദ്യാർത്ഥികൾക്ക് ലഭിക്കുന്നു. ഇത് വലിയൊരു പഠനാനുഭവവും ആത്മവിശ്വാസവും നൽകുന്നു.',
          'പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ: ബോർഡ് പരീക്ഷകൾക്ക് തയ്യാറെടുക്കാൻ പ്രത്യേക ബോർഡ് എക്സാം മെറ്റീരിയലുകളും, എൻട്രൻസ് പരിശീലനത്തിന് പ്രത്യേക എൻട്രൻസ് സ്റ്റഡി മെറ്റീരിയലുകളും നൽകുന്നു.',
          'കൃത്യസമയത്തുള്ള പോർഷൻ കംപ്ലീഷനും റിവിഷനും: എല്ലാ പാഠഭാഗങ്ങളും കൃത്യസമയത്ത് പൂർത്തിയാക്കുകയും, ബോർഡ് എക്സാം മുൻവർഷ ചോദ്യപേപ്പറുകൾ (Previous Year Question Papers) ഉൾപ്പെടെ വിശദമായി ചർച്ച ചെയ്തുകൊണ്ടുള്ള റിവിഷൻ ക്ലാസുകൾ നൽകുകയും ചെയ്യുന്നു.',
          'തുടർച്ചയായ പരീക്ഷകൾ: ഓരോ ചാപ്റ്റർ കഴിയുമ്പോഴും ബോർഡ് എക്സാം മാതൃകയിലുള്ള എഴുത്തുപരീക്ഷകളും എൻട്രൻസ് മാതൃകാ പരീക്ഷകളും ഉണ്ടായിരിക്കും.',
        ],
      },
      {
        heading: 'സ്കോളർഷിപ്പ് സൗകര്യം',
        points: [
          'പത്താം ക്ലാസ് (SSLC/CBSE) പരീക്ഷാ ഫലത്തിന്റെയും പ്ലസ് വൺ പരീക്ഷാ മാർക്കുകളുടെയും അടിസ്ഥാനത്തിൽ വിദ്യാർത്ഥികൾക്ക് ആകർഷകമായ സ്കോളർഷിപ്പുകളും ഫീസ് ഇളവുകളും ലഭിക്കുന്നതാണ്.',
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'entrance-crash',
    name: 'Entrance Crash Course',
    category: 'Intensive Coaching',
    badge: 'Mini-Repeaters',
    timing: 'April & May • 8:30 AM – 5:00 PM',
    desc: 'പ്ലസ് ടു ബോർഡ് പരീക്ഷകൾക്കും വിവിധ എൻട്രൻസ് പരീക്ഷകൾക്കും ഇടയിലുള്ള ഏപ്രിൽ, മെയ് മാസങ്ങളിലായി നടത്തുന്ന തീവ്ര പരിശീലന പരിപാടിയാണ് (Intensive Coaching Program) ആറ്റത്തിന്റെ എൻട്രൻസ് ക്രാഷ് കോഴ്സ്. രാവിലെ 8:30 മുതൽ വൈകുന്നേരം 5:00 വരെയാണ് ക്ലാസുകൾ നടക്കുന്നത്.',
    highlights: [
      'സമ്പൂർണ്ണ സിലബസ് കവറേജ് & പ്രോബ്ലം സോൾവിംഗ്',
      'ദൈനംദിന പരീക്ഷകളും ടെസ്റ്റ് സീരീസുകളും',
      'കരിയർ ഗൈഡൻസ് & ഹോസ്റ്റൽ സൗകര്യം',
    ],
    sections: [
      {
        heading: 'പ്രധാന സവിശേഷതകൾ',
        points: [
          'സമ്പൂർണ്ണ സിലബസ് കവറേജ് & പ്രോബ്ലം സോൾവിംഗ്: പ്ലസ് വൺ, പ്ലസ് ടു ക്ലാസുകളിലെ മുഴുവൻ പാഠഭാഗങ്ങളും എൻട്രൻസ് പരീക്ഷകൾക്ക് ആവശ്യമായ രീതിയിൽ പഠിപ്പിക്കുകയും, ഓരോ ചാപ്റ്ററിലെയും പ്രധാന മോഡൽ ചോദ്യങ്ങൾ (Model Entrance Questions) ക്ലാസ്സിൽ വർക്ക് ഔട്ട് ചെയ്യുകയും ചെയ്യുന്നു.',
          'ദൈനംദിന പരീക്ഷകളും ടെസ്റ്റ് സീരീസുകളും: പഠനനിലവാരം വിലയിരുത്തുന്നതിനായി എല്ലാ ദിവസവും പരീക്ഷകൾ ഉണ്ടായിരിക്കും. കൂടാതെ കോഴ്സിന്റെ വിവിധ ഘട്ടങ്ങളിലും അവസാനത്തിലുമായി വിപുലമായ ടെസ്റ്റ് സീരീസുകളും മോഡൽ പരീക്ഷകളും നടത്തുന്നു.',
          'പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ: ക്രാഷ് കോഴ്സിനായി പ്രത്യേകം തയ്യാറാക്കിയ എൻട്രൻസ് സ്റ്റഡി മെറ്റീരിയലുകൾ വിദ്യാർത്ഥികൾക്ക് നൽകുന്നു.',
          'പ്രഗത്ഭരായ അധ്യാപകർ: എൻട്രൻസ് പരിശീലന രംഗത്ത് വർഷങ്ങളുടെ അനുഭവസമ്പത്തുള്ള, കേരളത്തിലെ ഏറ്റവും പ്രശസ്തരായ അധ്യാപകരാണ് ക്ലാസുകൾക്ക് നേതൃത്വം നൽകുന്നത്.',
          'കരിയർ ഗൈഡൻസ്: പ്ലസ് ടുവിന് ശേഷമുള്ള ഉപരിപഠന സാധ്യതകളെക്കുറിച്ചും വിവിധ എൻട്രൻസ് പരീക്ഷകളെക്കുറിച്ചും വിദ്യാർത്ഥികൾക്ക് കൃത്യമായ അവബോധം നൽകുന്നതിനായി പ്രത്യേക കരിയർ ഗൈഡൻസ് സെഷനുകൾ ഉണ്ടായിരിക്കും.',
          'ഹോസ്റ്റൽ സൗകര്യം: ദൂരെ നിന്നും വരുന്നതും താമസസൗകര്യം ആവശ്യമുള്ളതുമായ വിദ്യാർത്ഥികൾക്ക് ഹോസ്റ്റൽ സൗകര്യം ലഭ്യമാണ്.',
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'board-exam-crash',
    name: 'Plus One & Plus Two Board Exam Crash Course',
    category: 'Holiday & Evening Revision',
    badge: 'Jan & Feb Revision',
    timing: 'Evening (5:30–7:30 PM) / Holiday Batch',
    desc: 'കേരള ഹയർ സെക്കൻഡറി പ്ലസ് വൺ, പ്ലസ് ടു ബോർഡ് പരീക്ഷകളിൽ ഉന്നത വിജയം ലക്ഷ്യമിടുന്ന വിദ്യാർത്ഥികൾക്കായി ജനുവരി, ഫെബ്രുവരി മാസങ്ങളിൽ നടത്തുന്ന പ്രത്യേക റിവിഷൻ പ്രോഗ്രാമാണിത്. ചുരുങ്ങിയ സമയം കൊണ്ട് മുഴുവൻ പാഠഭാഗങ്ങളും എളുപ്പത്തിൽ പഠിച്ചുതീർക്കാൻ സഹായിക്കുന്നു.',
    highlights: [
      'പരീക്ഷാധിഷ്ഠിത പഠനം & പ്രത്യേക ഷോർട്ട് നോട്ടുകൾ',
      'മുൻവർഷ ബോർഡ് ചോദ്യപേപ്പർ ചർച്ചകൾ',
      'ഈവനിംഗ് ബാച്ച് & ഹോളിഡേ ബാച്ച്',
    ],
    sections: [
      {
        heading: 'ബാച്ചുകളും സമയക്രമവും',
        points: [
          'ഈവനിംഗ് ബാച്ച് (Evening Batch): ജനുവരി, ഫെബ്രുവരി മാസങ്ങളിലെ പ്രവർത്തി ദിവസങ്ങളിൽ വൈകുന്നേരം 5:30 മുതൽ രാത്രി 7:30 വരെ.',
          'ഹോളിഡേ ബാച്ച് (Holiday Revision Batch): ഈവനിംഗ് ക്ലാസുകളിൽ പങ്കെടുക്കാൻ സാധിക്കാത്ത വിദ്യാർത്ഥികൾക്കായി ജനുവരി, ഫെബ്രുവരി മാസങ്ങളിലെ അവധി ദിവസങ്ങളിൽ രാവിലെ മുതൽ വൈകുന്നേരം വരെ.',
        ],
      },
      {
        heading: 'പ്രധാന സവിശേഷതകൾ',
        points: [
          'പരീക്ഷാധിഷ്ഠിത പഠനം: ബോർഡ് പരീക്ഷകളിൽ കൂടുതൽ മാർക്ക് നേടാൻ സഹായിക്കുന്ന രീതിയിൽ പ്രധാനപ്പെട്ട പാഠഭാഗങ്ങൾക്ക് ഊന്നൽ നൽകിയുള്ള ക്ലാസുകൾ.',
          'പ്രത്യേക ഷോർട്ട് നോട്ടുകൾ: ഓരോ ചാപ്റ്ററും വേഗത്തിൽ റിവൈസ് ചെയ്യാൻ സഹായിക്കുന്ന തരത്തിൽ തയ്യാറാക്കിയ പ്രത്യേക ഷോർട്ട് നോട്ടുകൾ നൽകുന്നു.',
          'മുൻവർഷ ചോദ്യപേപ്പർ ചർച്ചകൾ: മുൻവർഷങ്ങളിലെ ബോർഡ് എക്സാം ചോദ്യപേപ്പറുകൾ അടിസ്ഥാനമാക്കിയുള്ള പ്രത്യേക ചോദ്യോത്തര ചർച്ചകളും (Question Discussions) പരീക്ഷാ പരിശീലനവും.',
          'വേഗത്തിലുള്ള സിലബസ് കവറേജ്: അവസാന ഘട്ടത്തിൽ സമ്മർദ്ദമില്ലാതെ എല്ലാ വിഷയങ്ങളും കൃത്യമായി പഠിച്ചുറപ്പിക്കാൻ വിദ്യാർത്ഥികളെ പ്രാപ്തരാക്കുന്നു.',
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'foundation-course',
    name: 'NEET / JEE Foundation Course (Classes 8, 9 & 10)',
    category: 'High School Foundation',
    badge: 'Hybrid Mode',
    timing: 'Holidays • 8:30 AM – 1:30 PM (Offline & Online)',
    desc: 'എട്ടാം ക്ലാസ്, ഒൻപതാം ക്ലാസ്, പത്താം ക്ലാസ് വിദ്യാർത്ഥികളെ ഭാവിയിലെ NEET, JEE പോലുള്ള ദേശീയതല മത്സരപ്പരീക്ഷകൾക്ക് സജ്ജരാക്കുന്ന പ്രത്യേക ഫൗണ്ടേഷൻ പ്രോഗ്രാമാണിത്. CBSE, State സിലബസുകളിൽ പഠിക്കുന്ന വിദ്യാർത്ഥികൾക്ക് സമ്മർദ്ദമില്ലാതെ മുന്നോട്ട് കൊണ്ടുപോകാവുന്നതാണ്.',
    highlights: [
      'ഹൈബ്രിഡ് മോഡൽ (ഓൺലൈൻ & ഓഫ്‌ലൈൻ ക്ലാസുകൾ)',
      'ശാസ്ത്ര-ഗണിത വിഷയങ്ങളിൽ ശക്തമായ അടിത്തറ',
      'പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ & സ്കൂൾ പഠന പിന്തുണ',
    ],
    sections: [
      {
        heading: 'പഠനരീതിയും സമയക്രമവും (Hybrid Mode)',
        points: [
          'ഓഫ്‌ലൈൻ & ഓൺലൈൻ സൗകര്യം: വിദ്യാർത്ഥികളുടെ സൗകര്യാർത്ഥം ഹൈബ്രിഡ് മോഡലിൽ (ഓൺലൈൻ ആയും ഓഫ്‌ലൈൻ ആയും) ക്ലാസുകൾ ലഭ്യമാണ്.',
          'ഓഫ്‌ലൈൻ ക്ലാസ് സമയം: സ്കൂൾ ഇല്ലാത്ത അവധി ദിവസങ്ങളിൽ (Holidays) രാവിലെ 8:30 മുതൽ ഉച്ചയ്ക്ക് 1:30 വരെയാണ് ഓഫ്‌ലൈൻ ക്ലാസുകൾ നടക്കുന്നത്.',
        ],
      },
      {
        heading: 'പ്രധാന സവിശേഷതകൾ',
        points: [
          'ശക്തമായ അടിത്തറ: അടിസ്ഥാന ശാസ്ത്ര ആശയങ്ങളിലെ വ്യക്തതയില്ലായ്മ പരിഹരിച്ച്, ലോജിക്കൽ തിങ്കിംഗും അനലിറ്റിക്കൽ സ്കില്ലുകളും വളർത്തിയെടുക്കുന്ന രീതിയിലുള്ള പരിശീലനം.',
          'വിദഗ്ദ്ധരായ അധ്യാപകർ: എൻട്രൻസ് പരിശീലന രംഗത്ത് വർഷങ്ങളുടെ പരിചയമുള്ളതും, ഹൈസ്കൂൾ വിദ്യാർത്ഥികൾക്ക് ഫൗണ്ടേഷൻ ക്ലാസുകൾ നൽകി പ്രത്യേക വൈദഗ്ദ്ധ്യം നേടിയതുമായ അധ്യാപകരാണ് ക്ലാസുകൾ നയിക്കുന്നത്.',
          'പ്രത്യേക സ്റ്റഡി മെറ്റീരിയലുകൾ: ഫൗണ്ടേഷൻ തലത്തിലുള്ള പഠനത്തിനായി പ്രത്യേകം തയ്യാറാക്കിയ സ്റ്റഡി മെറ്റീരിയലുകൾ വിദ്യാർത്ഥികൾക്ക് നൽകുന്നു.',
          'സ്കൂൾ പഠനത്തിന് പിന്തുണ: എൻട്രൻസ് പരിശീലനത്തോടൊപ്പം തന്നെ വിദ്യാർത്ഥികളുടെ നിലവിലുള്ള സ്കൂൾ പരീക്ഷകളിലും മികച്ച വിജയം നേടാൻ ഈ ക്ലാസുകൾ സഹായിക്കുന്നു.',
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=80',
  },
];

export default function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section id="courses" className="py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-white via-slate-50/50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 tracking-tight">
            Our Courses
          </h2>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group bg-white rounded-2xl border border-gray-200/80 hover:border-red-300 shadow-sm hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300 flex flex-col overflow-hidden relative"
            >
              {/* Top Image Banner with Badges */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={course.image}
                  alt={`${course.name} at Atom Institute`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Top Left Badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/90 backdrop-blur-md text-gray-900 shadow-sm">
                    {course.category}
                  </span>
                </div>

                {/* Top Right Badge */}
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-600 text-white shadow-sm">
                    {course.badge}
                  </span>
                </div>

                {/* Course Name & Timing Over Image Bottom */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight drop-shadow-sm leading-snug">
                    {course.name}
                  </h3>
                  <p className="text-[11px] text-gray-200 font-light flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-red-300 shrink-0" />
                    <span className="truncate">{course.timing}</span>
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                {/* Description */}
                <p className="text-xs sm:text-[13px] text-gray-600 font-light leading-relaxed line-clamp-4">
                  {course.desc}
                </p>

                {/* Key Highlights Checklist */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {course.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-700 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Footer */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-red-600 transition cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Course Details</span>
                  </button>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-medium transition-all group-hover:bg-red-600 group-hover:text-white"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Course Details Modal (Shows complete Malayalam description & features) */}
      {selectedCourse && (
        <div
          onClick={() => setSelectedCourse(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-2xl border border-gray-200 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col rounded-xl"
          >
            <div className="bg-red-600 text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
              <div>
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded mb-1">
                  {selectedCourse.category}
                </span>
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  {selectedCourse.name}
                </h3>
                <p className="text-xs text-red-100 mt-0.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedCourse.timing}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="p-1.5 hover:bg-red-700 rounded transition cursor-pointer shrink-0"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-gray-700">
              <p className="text-xs sm:text-sm leading-relaxed text-gray-700 bg-slate-50 p-4 border border-gray-100 rounded-lg">
                {selectedCourse.desc}
              </p>

              {selectedCourse.sections.map((section, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h4 className="text-sm font-bold text-red-600 border-b border-gray-100 pb-1">
                    {section.heading}
                  </h4>
                  <ul className="space-y-2">
                    {section.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="px-5 py-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="px-4 py-2 border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 text-xs font-medium rounded-lg cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg transition shadow-sm"
              >
                <span>Enquire / Register Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
