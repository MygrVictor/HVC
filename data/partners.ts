/** Clients affichés autour du hub dans la scène du scroll. */
export type Partner = {
  name: string;
  /** Logo dans public/partenaires. Sans logo, le médaillon affiche les initiales. */
  src?: string;
  /** cover : l'image remplit le médaillon, contain : logo entier sur fond blanc */
  fit: "cover" | "contain";
  /** fond du médaillon quand le logo est sur fond sombre (défaut : blanc) */
  bg?: string;
};

export const partners: Partner[] = [
  { name: "Drive Line Connect", src: "/partenaires/drive-line-connect.png", fit: "cover", bg: "#0e1b3d" },
  { name: "Atlantic Kids", src: "/partenaires/atlantic-kids.png", fit: "contain" },
  { name: "La Garde-Robe Cellulaire", src: "/partenaires/la-garde-robe-cellulaire.jpg", fit: "cover" },
  { name: "Les Petits Biscuits", src: "/partenaires/les-petits-biscuits.jpg", fit: "cover" },
  { name: "All Services Montagne", src: "/partenaires/all-services-montagne.png", fit: "contain" },
  { name: "Mow & My", src: "/partenaires/mowandmy.jpg", fit: "cover" },
  { name: "Les P'tits Bonheurs", src: "/partenaires/les-ptits-bonheurs.jpg", fit: "cover" },
];
