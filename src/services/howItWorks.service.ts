export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  detail: string;
  status: "website" | "desktop";
};

export type HowItWorksContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  introduction: {
    title: string;
    description: string;
  };
  steps: ProcessStep[];
  activationNotice: {
    title: string;
    description: string;
  };
  preparation: {
    title: string;
    description: string;
    items: string[];
  };
  closing: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

// Local content source for the initial frontend.
// This service can later fetch the same data structure from a Node.js API.

export async function getHowItWorksContent(): Promise<HowItWorksContent> {
  return {
    hero: {
      eyebrow: "HOW IT WORKS",
      title: "Getting started with The Nexbit, step by step.",
      description:
        "Understand the journey from exploring the product to installing the desktop application and learning about its trial process.",
    },

    introduction: {
      title: "A simple guide to getting started.",
      description:
        "The process begins with downloading the approved installer and installing the application. After installation, the remaining product and trial steps are handled through the desktop application and its licensing infrastructure.",
    },

    steps: [
      {
        number: "01",
        title: "Visit the Download Center",
        description:
          "Start by visiting The Nexbit Download Center to find the approved desktop installer and its available product information.",
        detail:
          "Check the published installer details and system requirements before downloading.",
        status: "website",
      },
      {
        number: "02",
        title: "Install the application",
        description:
          "Once the installer has been downloaded, follow the installation instructions provided for the approved application release.",
        detail:
          "Use the official installation guidance and follow the instructions displayed by the installer.",
        status: "desktop",
      },
      {
        number: "03",
        title: "Open the application",
        description:
          "After installation, launch the desktop application to continue with the available product setup and trial instructions.",
        detail:
          "The application's interface will guide you through its available next steps.",
        status: "desktop",
      },
      {
        number: "04",
        title: "Enter the required details",
        description:
          "The documented trial journey includes entering customer details within the desktop application.",
        detail:
          "The exact fields and production workflow must be confirmed by the desktop development team.",
        status: "desktop",
      },
      {
        number: "05",
        title: "Receive your trial key",
        description:
          "The documented workflow describes trial-key generation through the existing licensing infrastructure and delivery to the customer's email.",
        detail:
          "Actual eligibility, key generation and email delivery depend on the confirmed desktop licensing workflow.",
        status: "desktop",
      },
      {
        number: "06",
        title: "Activate the trial",
        description:
          "The documented journey includes entering the received product key in the desktop application.",
        detail:
          "The application and its licensing system are responsible for validating and activating the trial.",
        status: "desktop",
      },
      {
        number: "07",
        title: "Start exploring the product",
        description:
          "After completing the approved setup and activation process, you can begin exploring the desktop application.",
        detail:
          "Refer to the product information and available application guidance for further details.",
        status: "desktop",
      },
    ],

    activationNotice: {
      title: "A note about trial activation",
      description:
        "Trial eligibility, customer details, product-key generation, email delivery and activation are managed by the existing desktop licensing infrastructure. The final production workflow must be confirmed by the desktop development team before these instructions are treated as definitive.",
    },

    preparation: {
      title: "Before you get started",
      description:
        "A few checks can help you follow the installation process more smoothly.",
      items: [
        "Visit the official The Nexbit Download Center.",
        "Review the published operating-system compatibility information.",
        "Check the minimum system requirements once they are officially available.",
        "Download only the approved installer.",
        "Follow the installation and activation instructions provided for the actual release.",
      ],
    },

    closing: {
      title: "Ready to explore The Nexbit?",
      description:
        "Visit the product overview to understand the desktop product, or head to the Download Center when the approved installer is available.",
      ctaLabel: "Explore Product",
      ctaHref: "/products",
    },
  };
}
