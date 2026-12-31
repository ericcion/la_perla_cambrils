export const sections = ['notice', 'privacy', 'cookies', 'terms'];
export const languages = {es:'Español',ca:'Català',en:'English',fr:'Français'};
export const legalMenu = {
  es: {
    energy:"Eficiencia energética", energyDate:"Edificio existente. Etiqueta válida hasta el 13 de marzo de 2031.",
    energyUse:"Consumo E · 193 kWh/m²/año", energyCO2:"Emisiones E · 35 kg CO₂/m²/año",
    notice:['aviso-legal','Aviso legal'], privacy:['privacidad','Privacidad'], cookies:['cookies','Cookies'], terms:['condiciones','Condiciones de reserva'],
    back:'Volver al apartamento', title:'Información legal', print:'Imprimir o guardar en PDF', contact:'Contactar por WhatsApp', date:'30 de diciembre de 2026',
    draft:'Versión de revisión · Pendiente de completar la identificación del titular.',
    first:'Al abrir WhatsApp, le pasamos el borrador para que puedas revisarlo. Si lo envías, el titular de La Perla usará tu número y mensaje para atender la consulta y preparar tu reserva. Puedes ejercer tus derechos por ese mismo canal.',
    action:'Abrir WhatsApp', note:'La consulta no bloquea fechas ni implica ningún pago.',
    reviews:'Selección de reseñas de Airbnb, resumidas y traducidas. La Perla no verifica las estancias por separado.',
    assistance:'Los perros de asistencia no pagan suplemento. No los incluyas en el número de mascotas.',
    limit:'La estancia turística está limitada a 31 días seguidos. Para otras duraciones, consúltanos.',
  },
  ca: {
    energy:"Eficiència energètica", energyDate:"Edifici existent. Etiqueta vàlida fins al 13 de març de 2031.",
    energyUse:"Consum E · 193 kWh/m²/any", energyCO2:"Emissions E · 35 kg CO₂/m²/any",
    notice:['avis-legal','Avís legal'], privacy:['privacitat','Privacitat'], cookies:['cookies','Galetes'], terms:['condicions','Condicions de reserva'],
    back:'Torna a l’apartament', title:'Informació legal', print:'Imprimeix o desa en PDF', contact:'Contacta per WhatsApp', date:'30 de desembre de 2026',
    draft:'Versió de revisió · Pendent de completar la identificació del titular.',
    first:'Quan obres WhatsApp, li passem l’esborrany perquè el puguis revisar. Si l’envies, el titular de La Perla farà servir el teu número i el missatge per atendre la consulta i preparar la reserva. Pots exercir els teus drets pel mateix canal.',
    action:'Obre WhatsApp', note:'La consulta no bloqueja dates ni implica cap pagament.',
    reviews:'Selecció de ressenyes d’Airbnb, resumides i traduïdes. La Perla no verifica les estades per separat.',
    assistance:'Els gossos d’assistència no paguen suplement. No els incloguis en el nombre de mascotes.',
    limit:'L’estada turística es limita a 31 dies seguits. Per a altres durades, consulta’ns.',
  },
  en: {
    energy:"Energy efficiency", energyDate:"Existing building. Label valid until 13 March 2031.",
    energyUse:"Energy use E · 193 kWh/m²/year", energyCO2:"Emissions E · 35 kg CO₂/m²/year",
    notice:['legal-notice','Legal notice'], privacy:['privacy','Privacy'], cookies:['cookies','Cookies'], terms:['booking-terms','Booking terms'],
    back:'Back to the apartment', title:'Legal information', print:'Print or save as PDF', contact:'Contact us on WhatsApp', date:'30 December 2026',
    draft:'Review copy · Full details of the operator are pending.',
    first:'Opening WhatsApp shares the draft with that service for you to review. If you send it, the host at La Perla will use your number and message to answer your enquiry and prepare your booking. You can exercise your privacy rights through the same channel.',
    action:'Open WhatsApp', note:'An enquiry does not hold your dates or commit you to payment.',
    reviews:'Selected Airbnb reviews, summarised and translated. La Perla does not independently verify stays.',
    assistance:'Assistance dogs stay free. Please leave them out of the pet count.',
    limit:'Tourist stays are limited to 31 consecutive days. Please contact us about longer stays.',
  },
  fr: {
    energy:"Performance énergétique", energyDate:"Bâtiment existant. Étiquette valable jusqu’au 13 mars 2031.",
    energyUse:"Consommation E · 193 kWh/m²/an", energyCO2:"Émissions E · 35 kg CO₂/m²/an",
    notice:['mentions-legales','Mentions légales'], privacy:['confidentialite','Confidentialité'], cookies:['cookies','Cookies'], terms:['conditions','Conditions de réservation'],
    back:'Retour à l’appartement', title:'Informations légales', print:'Imprimer ou enregistrer en PDF', contact:'Nous contacter sur WhatsApp', date:'30 décembre 2026',
    draft:'Version de travail · Identification du responsable à compléter.',
    first:'À l’ouverture de WhatsApp, le brouillon est transmis à ce service pour relecture. Si vous l’envoyez, l’hôte de La Perla utilisera votre numéro et votre message pour répondre à votre demande et préparer la réservation. Vous pouvez exercer vos droits par le même canal.',
    action:'Ouvrir WhatsApp', note:'La demande ne bloque aucune date et ne vous engage à aucun paiement.',
    reviews:'Sélection d’avis Airbnb résumés et traduits. La Perla ne vérifie pas les séjours de manière indépendante.',
    assistance:'Les chiens d’assistance sont accueillis sans supplément. Ne les comptez pas parmi les animaux.',
    limit:'Le séjour touristique est limité à 31 jours consécutifs. Pour un séjour plus long, contactez-nous.',
  }
};
export const legalPath=(lang,section)=>'/'+lang+'/'+legalMenu[lang][section][0]+'/';
export const whatsappUrl='https://wa.me/34636473596';
export const rtc='HUTT-057196';
export const rentalId='ESFCTU00004303100024793000000000000000000HUTT-0571968';

