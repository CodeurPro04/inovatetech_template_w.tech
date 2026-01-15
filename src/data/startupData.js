// src/data/startupData.js
import {
  Rocket,
  Zap,
  Users,
  Target,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

export const startupInfo = {
  name: "InnovateTech",
  tagline: "Propulsons votre idée vers le succès",
  phone: "+225 1 34 56 78 90",
  email: "hello@innovatetech.com",
  address: "15 Rue de l'Innovation, 75002 Paris",
};

export const metrics = [
  { number: "15+", label: "Startups Lancées" },
  { number: "2M€", label: "Levées de Fonds" },
  { number: "98%", label: "Satisfaction Clients" },
  { number: "4", label: "Semaines Moyennes" },
];

export const services = [
  {
    icon: Rocket,
    title: "Lancement Rapide",
    description:
      "MVP développé en 4 semaines avec les technologies les plus récentes",
  },
  {
    icon: Zap,
    title: "Scale Immédiat",
    description: "Architecture scalable prête pour la croissance exponentielle",
  },
  {
    icon: Users,
    title: "Équipe Dédiée",
    description: "Experts spécialisés dans le développement startup",
  },
  {
    icon: Target,
    title: "Focus Résultats",
    description: "Métriques et analytics intégrés dès le départ",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery Session",
    description: "Analyse approfondie de votre idée et définition des objectifs",
    duration: "1 semaine",
  },
  {
    step: "02",
    title: "Prototypage",
    description: "Création du MVP avec les fonctionnalités essentielles",
    duration: "2 semaines",
  },
  {
    step: "03",
    title: "Développement",
    description: "Construction de la solution complète avec tests intensifs",
    duration: "3 semaines",
  },
  {
    step: "04",
    title: "Lancement & Scale",
    description: "Déploiement et préparation pour la croissance",
    duration: "1 semaine",
  },
];

export const portfolioItems = [
  {
    name: "FoodDelivery Pro",
    category: "Application Mobile",
    description:
      "Plateforme de livraison de nourriture avec IA de recommandation",
    results: "+300% de croissance en 6 mois",
    image: "🍔",
  },
  {
    name: "FinTech Solutions",
    category: "Web App",
    description:
      "Solution bancaire digitale pour particuliers et professionnels",
    results: "Levée de 1.5M€ réussie",
    image: "💳",
  },
  {
    name: "HealthTrack",
    category: "SaaS",
    description: "Application de suivi médical et wellness avec analytics",
    results: "10k utilisateurs actifs",
    image: "❤️",
  },
];

export const blogPosts = [
  {
    title: "Les 5 erreurs à éviter lors du lancement de votre MVP",
    excerpt:
      "Découvrez comment optimiser votre produit minimum viable pour attirer les premiers investisseurs.",
    date: "15 Mars 2024",
    readTime: "5 min",
    category: "Lancement",
  },
  {
    title: "Scale-up : comment préparer votre infrastructure technique",
    excerpt:
      "Les bonnes pratiques pour une architecture qui scale avec votre croissance.",
    date: "12 Mars 2024",
    readTime: "7 min",
    category: "Technique",
  },
  {
    title: "Les métriques essentielles pour mesurer le succès de votre startup",
    excerpt:
      "Focus sur les KPI qui comptent vraiment pour les investisseurs.",
    date: "8 Mars 2024",
    readTime: "6 min",
    category: "Growth",
  },
  {
    title: "Comment pitcher efficacement devant des investisseurs",
    excerpt: "Notre guide complet pour un pitch qui marque les esprits.",
    date: "5 Mars 2024",
    readTime: "8 min",
    category: "Finance",
  },
];

export const technologies = [
  "React/Next.js",
  "Node.js",
  "Python/Django",
  "React Native",
  "AWS",
  "MongoDB",
  "PostgreSQL",
  "Docker",
];

export const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "solutions", label: "Solutions" },
  { id: "process", label: "Process" },
  { id: "realisations", label: "Réalisations" },
  //{ id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export const offers = {
  mvp: {
    icon: Lightbulb,
    features: [
      "Design UX/UI optimisé",
      "Fonctionnalités core",
      "Backend scalable",
      "Dashboard analytics",
      "Support technique",
    ],
  },
  scale: {
    icon: TrendingUp,
    features: [
      "Architecture microservices",
      "CDN global",
      "Base de données avancée",
      "Monitoring 24/7",
      "Équipe dédiée",
    ],
  },
};
