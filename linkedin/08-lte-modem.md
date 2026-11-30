# LTE modem dashboard

- Kind: feed post
- Status: draft
- Do not post firmware, band plans, or credential screens.

## Post

The hard part of a modem admin panel is not the first page. It is page forty, when another setting arrives.

At NOBKA I built the responsive administration dashboard for an LTE modem with React, Redux and Axios. The product has a wide configuration surface, so the UI had to be a system, not a set of one-off screens.

What I put in place:

- Shared controls: radio, multiselect, input, menu button, loading state.
- Forms through redux-form and hooks, because the inputs were the product.
- A page and sub-pages for each device feature.
- API calls split by feature, so a change had a file you could find.
- Separate reducers for loading and the other shared processes.
- Git, and comments on the components, because the next person was usually me three months later.

That structure is what kept the surface maintainable. A new modem feature was another page and another API file, not a rewrite.

React, Redux, Axios.
