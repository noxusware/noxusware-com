# Login, register and account pages

Taken off the website on 24 December 2026 and kept here. Nothing in `archive/` is built or published.

To bring them back:

1. Copy the `app`, `components/account`, `hooks` and `lib` files here to the same paths in the project.
2. Put the Login / Log out links back in the menu. `components/sections/Navbar.tsx` here is the menu as it was;
   compare it with the current one, which may have changed since.
3. Run `npm run lint` and `npm run build`.

Before publishing them again: the login check runs in the visitor's browser, so its password can be read
in the site's code, and registering creates no real account. A real login needs a server.
