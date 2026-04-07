# Kasaysayan ng Pilipinas (1521–1946) – Interactive Web Editorial

An **open-source interactive documentation of Philippine history** covering events from Spanish colonization, American occupation, to World War II and the path to independence. Developed using **Next.js**, this project provides educational and accessible content for historians, students, and enthusiasts.

## Features

* Chronological timeline of Philippine history (1521–1946)
* Interactive and responsive web interface
* Multi-font support with **Playfair Display** for historical aesthetic
* SEO-optimized metadata for better search visibility
* Modular page data stored in `/src/app/data/pages.tsx` for easy editing and expansion

## Installation

```bash
git clone https://github.com/your-username/kasaysayan-ph.git
cd kasaysayan-ph
npm install
npm run dev
```

* The site will be available at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/src
  /app
    /data
      pages.tsx      # Main data source for historical content
    globals.css
    layout.tsx
/providers
  providers.tsx
```

* **pages.tsx**: Add new historical events, figures, or sections here. Each entry can include:

  * `id`: unique identifier
  * `sectionLabel`: display label for the section
  * `bgColor` or `bgImage`: optional styling
  * `theme`: "dark" or "light" for text color contrast

Example:

```ts
export const pages = [
  {
    id: "spanish-colonial-period",
    sectionLabel: "Spanish Colonial Period (1565–1898)",
    bgColor: "#fdf6e3",
    theme: "light",
  },
  {
    id: "philippine-revolution",
    sectionLabel: "Philippine Revolution (1896–1898)",
    bgColor: "#f4f4f4",
    theme: "light",
  },
];
```

## Contributing

1. Fork the repository
2. Add or update content in `/src/app/data/pages.tsx`
3. Commit changes and push to your branch
4. Open a **Pull Request** describing your updates

> Contributions to expand coverage of Philippine history are highly encouraged. Focus on factual accuracy and sources when adding new sections.

## License

This project is **MIT licensed**. See the [LICENSE](LICENSE) file for details.

## Acknowledgments

* **Jommel P. Tactaquin**, Head of Research and Documentation, Philippine Veterans Affairs Office
* Inspired by the rich history and culture of the Philippines
