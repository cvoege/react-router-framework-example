# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.


# Notes

* Still has the annoying path delay thing. Working around it with the whole Await deal should still be possible but it's lame to end up having to do that with such a comprehensive framework
* Any change in search params triggers loaders no matter what
* Doesn't have the level of type safety that tanstack router has, but has some. Notably no type safety on search params, on links. But it does have type safety on loaders.
* Lazy loading and stuff is super automatic and seems to work well.
* Feels like some utilities are frustratingly missing. The biggest thing is the way that you have to constantly parse and unparse URLSearchParams for Link components since they only work with `search`. Search params in general feel like an afterthought. Another one is constructing paths, you just have to use string templating or `generatePath`, which isn't very refactorable.
* Still have to declare all your routes centrally. It's not as bad here, the boilerplate is pretty small, and it makes it so you can define your file structure how you want. But it is one thing to do on every route.
