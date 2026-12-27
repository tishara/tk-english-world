# TK Teacher story

The published site is a static Next.js export embedded in the existing homepage. From this directory, use Node 22 or newer and run

```sh
npm ci
npm run build
```

Commit index.html and the matching _next/static output at the repository root with the source changes. Preview by serving the parent of the repository at http://localhost:4175/tk-english-world/ with a static file server. For a different deployment path, change basePath in next.config.mjs and rebuild.

- pages/index.jsx contains the React navigation, copy, looping picture, interactive letters and speech.
- ../adventure.css controls responsive layout and idle movement.
- ../images/adventure holds optimized art and the display typeface with its license.
- direct.js coordinates the scroll timeline, navigation, reduced motion and the existing classroom. Timeline units run from 0 to 100.
- scene.js plays the looping hero picture and keeps its left edge on the screen edge. The picture is 21:9 and 16:9 windows show its left part. Replace images/adventure/scene.mp4 and scene.webp together, since the still is shown until the video starts.
- train.js drives the train along the bridge in the picture. Its rail points use the 1920 x 1080 scene, so update them if the bridge moves. trackmask.webp hides the train behind the tree and flowers.
- sections.html preserves the HTML from the teacher section through the footer. The closing div after the teacher ends the pinned scene. The existing style.css and motion.js control the remaining page.
- export.mjs assembles the final homepage. Direct edits to the generated index.html are overwritten by the build.

Check desktop, portrait and reduced motion after changes. Scroll both directions, try the Butterfly bubble and all three letters with an English speech voice installed, then check Meet TK Teacher, Read More and the mobile menu.

The two small butterflies on wide screens are part of `images/adventure/scene.mp4`, so they can pass behind the unicorn and the girl. Phones show two extra ones from the page itself.

`media/unicorn.mp4` and `media/riders.mp4` hold colour in the top half and transparency in the bottom half. `cutout.js` draws them without a background; `unicorn.js` keeps the unicorn above the rails and behind the car. `media/unicorn-girl.mp4` works the same way; `arrival.js` flies it into the contact section with the scroll.
