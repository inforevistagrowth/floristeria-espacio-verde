export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "El Silencio de los Pétalos",
    price: 35350,
    category: "Serie Boticaria",
    description: "Un lujoso ramo minimalista de rosas color crema y delicada paniculata en un jarrón de cristal contemporáneo.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpJwvZP0OWhpRIm9IuL1jQSbscBoRE49I9Qo_O4hf8iW9fDt4m8sG1dPrXyROZNA1IUEieObjnPEdjUfU7MurCuQnBntjOvz5NzhOIueVjwbWQIvKt1ktbZpqKx4roby7LQlKVYVgGftLDOtMC4CHWL3ts1mG-U7A1NhrWUz_pCMIC8jB93vX0GSJbTy4JBbBFW4bxY1w64-Mraezg-oSNi3UoBo_DbI0eOVfjrdnpIQKvnDS96oQlBwThx_q5tdUnYotUQvElZ7E6"
  },
  {
    id: "2",
    name: "Floración en Hora Dorada",
    price: 45000,
    category: "Colección Signature",
    description: "Un arreglo orgánico de flores silvestres y botánicos secos en un recipiente de cerámica con acabado mate.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZEjrSqYa-w9Z6cpq9HpJlLERI_GjTSMSjERcuvo2fJAyCARlOPrOQkvlemHC_pWUyH8Ltx1Le0-lwSLHN0rms-N2q41wLxncJqzXn0lYVNBuKeQINMpM4kHvCnNUN7lh8CprY_-kA4FN6x0FQj8b-LjDcrnYejED9wKiuL26MA-Vr1Lgg_Gk2nCp7cH9TQRnIPkk2Yi7oSRHk8hH9TJayMyBs3rj_YWaE8L6XiDznl3p4LctTerOSBx9qN6lsMoKm5TUHBf6jYnLE"
  },
  {
    id: "3",
    name: "El Tallo del Escultor",
    price: 28990,
    category: "Escultura Botánica",
    description: "Un impactante tallo único de una flor Protea exótica en un jarrón alto de color carbón minimalista.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjcEdqZwirq_P_uKJ7Ow5ljEAfH4Xckzt720HXs3K5ZoAeXBArcrUMKENFujyzHvLkIpeInxiNh2R5jIK7LjSRaHQDraIUErlPyxotnlcWLUFeCp32vPMOGAnYh1E3E24j8rBlX1YjZdT1T8cPpxCtafJR2HNQtGwvrHlneYl8sgPq9xcOL8H6jrRwL5vYDHpzGXRsHYzEj9FTgz0wJbOXDpbg9kqkd6TCBxA1V8b-EgkUbpgfxwgL8UlYe0yzh1C4UzrR0KZfgNSy"
  },
  {
    id: "4",
    name: "Ensueño de Abril",
    price: 32500,
    category: "Selecciones de Temporada",
    description: "Un exuberante arreglo de tulipanes blancos y hojas de eucalipto en un cuenco de cristal artesanal soplado a mano.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA90nAjy19o0eFk1pUtIxDup-epTHESiv2R905Dd1SGmq8iScfiidvc_geDBo4Wyn0J_nWLEuwq8M606zPalt6HeDqUJjyJilU9lCJfYyK_81mwwP40bDF5GJAMt09suCOcj8p9246jlWxajEYykrCUIaDLiUXb--keXlKNMIH72Pr14rah1kOGfbIpRTh5CkW44AoTlrtgnaIMyifuxcoXBPmgQJ-vVMDUIe_LItsLRzwWnHe-ASLNdtUBkbSPX-4WPRACrqBS0cID"
  },
  {
    id: "5",
    name: "Ecos Silenciados",
    price: 25000,
    category: "Botánicos Secos",
    description: "Una composición sofisticada de lavanda seca y hierba de la pampa en un jarrón de cerámica minimalista.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxG3o_Xgo2E7_Z5w1oGLOLGFLWXo-salRtgJINIqjDcqkJtJhDu41qu5s0LepKpiGjAjGatjOngck9dTfGYcNtm7ITYhXsjDzLox2XIRGgaS97clWhxHyBSRHy1Tm46zewgXHJtwMYlLL3gsl1pJ7SKVu1ws7VjDERTA6RZJ8y5xhchhG7VdrF_oATP5x6nhNo-73cQ1aNhycS1fGxEjgN9guHEMhpLKEupabhltAPb_h-pKSV1JOE4BTOKLrA56L0KWzCmQSKDB8L"
  },
  {
    id: "6",
    name: "La Orquídea de Gala",
    price: 120000,
    category: "Grandes Ocasiones",
    description: "Un gran centro de mesa de orquídeas blancas y follaje verde intenso presentado en una elegante bandeja de laca negra.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4_1-XKphtBj6nR0wcX58yUtmxMXZpeDO7-_y1T55WUQ_muz_J6rm8V5y_y_E3t27HCdWF3ib8ib5ydPozjxFq5bWuNsnFU1exy4ZqhFKupDwQe6HbsDJCvGLCmpM5EQD2uHOwhhyMpzzWXf6SAnai3TAn7zqT3HMPYjI6U7Iqm08Hz3ahPfgR8YS6--I1Ul74RNL1sO_skDwzrN4lRpsehTLHzBOAUVy21JXznR70-LqaiEsiqvhL4CkvKuGNYKSUQgTduT6rGLLP"
  }
];

export const UPSELL_PRODUCTS: Product[] = [
  {
    id: "u1",
    name: "Vela de Higo y Sándalo",
    price: 12500,
    category: "Aromaterapia",
    description: "Vela artesanal de cera de soja con notas profundas de higo maduro.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "u2",
    name: "Caja de Bombones Brut",
    price: 18990,
    category: "Delicatessen",
    description: "Selección de 12 bombones de cacao puro y flores comestibles.",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "u3",
    name: "Tarjeta Caligrafiada",
    price: 5000,
    category: "Papelería",
    description: "Tarjeta de papel artesanal con caligrafía hecha a mano.",
    image: "https://images.unsplash.com/photo-1581440864332-9ec64917a151?auto=format&fit=crop&q=80&w=400"
  }
];
