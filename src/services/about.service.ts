export type AboutHeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export type AboutCard = {
  number: string;
  title: string;
  description: string;
};

export type AboutContent = {
  hero: AboutHeroContent;
  introduction: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  focus: {
    eyebrow: string;
    title: string;
    description: string;
    cards: AboutCard[];
  };
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    cards: AboutCard[];
  };
  closing: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

// Current implementation uses local content.
// Later this function can fetch the same structure from a Node.js API.

export async function getAboutContent(): Promise<AboutContent> {
  return {
    hero: {
      eyebrow: "ABOUT THE NEXBIT",
      title: "A clearer way to explore desktop security.",
      description:
        "The Nexbit brings product information, security feature explanations and practical digital safety resources together in one place. Explore the product, understand its capabilities and find the information you need.",
      primaryCta: {
        label: "Explore the Product",
        href: "/products",
      },
      secondaryCta: {
        label: "Discover Features",
        href: "/features",
      },
    },

    introduction: {
      eyebrow: "GET TO KNOW THE NEXBIT",
      title: "One place to understand the product and its purpose.",
      paragraphs: [
        "The Nexbit is a website created to introduce a desktop security product and make its information easier to explore. Visitors can learn about the product, review its security-related capabilities, understand available plans and find relevant product guidance.",
        "Rather than making visitors search across different places for basic information, this website brings product details, feature explanations, download information and educational resources into a structured experience.",
        "Whether you are exploring desktop security software for the first time or comparing product information, The Nexbit provides a starting point for making a more informed decision.",
      ],
    },

    focus: {
      eyebrow: "WHAT YOU CAN EXPLORE",
      title: "Product information, organized around your needs.",
      description:
        "The website brings together the main information visitors may need before exploring or using the desktop product.",
      cards: [
        {
          number: "01",
          title: "Product Overview",
          description:
            "Understand what The Nexbit product is, explore its purpose and find the essential product information in one place.",
        },
        {
          number: "02",
          title: "Security Features",
          description:
            "Explore detailed explanations of the security-related feature areas presented on the product website.",
        },
        {
          number: "03",
          title: "Plans & Pricing",
          description:
            "Review available trial and subscription information, including the details that are officially confirmed.",
        },
        {
          number: "04",
          title: "Product Downloads",
          description:
            "Find the download information, approved installer details and installation guidance when they are available.",
        },
        {
          number: "05",
          title: "Digital Safety Resources",
          description:
            "Explore educational information about online safety, malware awareness and practical security topics.",
        },
        {
          number: "06",
          title: "Help & Guidance",
          description:
            "Find answers to common product questions and discover the appropriate information channels.",
        },
      ],
    },

    approach: {
      eyebrow: "OUR WEBSITE APPROACH",
      title: "Information should be clear before decisions are made.",
      description:
        "The Nexbit website is structured to help visitors understand the product instead of relying on unclear or unverified claims.",
      cards: [
        {
          number: "01",
          title: "Clear Product Information",
          description:
            "Product descriptions and feature explanations should help visitors understand what is being presented.",
        },
        {
          number: "02",
          title: "Understandable Guidance",
          description:
            "Product navigation, download information and educational resources should be easy to find and follow.",
        },
        {
          number: "03",
          title: "Transparent Plan Details",
          description:
            "Pricing, subscription conditions and product availability should be displayed using confirmed information.",
        },
        {
          number: "04",
          title: "Useful Resources",
          description:
            "Security education and product guidance should help visitors learn about relevant digital safety topics.",
        },
      ],
    },

    closing: {
      title: "Explore The Nexbit at your own pace.",
      description:
        "Start with the product overview, discover the available feature information and explore the options presented on the website.",
      ctaLabel: "Explore The Product",
      ctaHref: "/products",
    },
  };
}
