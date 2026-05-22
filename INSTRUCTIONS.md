# Sonu Digital Vision - Owner's Manual

Welcome to your new digital studio. This guide will show you how to manage your content effortlessly using the **Command Center**.

---

## 1. The Command Center (`src/config/site-content.ts`)
Almost everything you see on the site is controlled from this one file. 

### Managing the Hero Section (Home Page Top)
You can choose three different vibes for your entrance:
1.  **Cinematic Video**: Set `videoPath: "/your-video.mp4"`.
2.  **Hero Image**: Clear `videoPath` and set `imagePath: "/your-image.jpg"`.
3.  **Visual Slideshow**: Clear both paths and add multiple links to the `images: [...]` list.
    *   *Tip: Slideshows now feature a seamless cross-fade dissolve.*

### Selected Works (Home Page Gallery)
The "Selected Works" section is smart. 
- It automatically pulls the first 4 photos from your `public/images/portfolio` folder.
- On mobile, it intelligently uses **16:9 widescreen** for carousels and **2:3 portrait** for single shots to keep that magazine-editorial look.

---

## 2. Managing Your Media
The site is built to "see" your work automatically.

### Portfolio & Full Gallery
1.  Open the folder: `public/images/portfolio`
2.  Drop your `.jpg` or `.png` files in there.
3.  **That's it!** They will appear in the full Portfolio page and the Home Page automatically.

### Services Photos
Each service has its own folder in `public/images/services/`.
- Drop photos into `public/images/services/wedding/` to update the Wedding section, etc.

---

## 3. High-Res Photo Tips
Because your work is high-end, your files are likely very large. To keep the site fast:
- **Optimization**: I've added GPU Hardware Acceleration to the site to handle your files.
- **Pro Tip**: For the best speed, resize your photos to **2000px wide** and use [TinyJPG.com](https://tinyjpg.com) before uploading.

---

## 4. Contact Form
The contact form is connected to your **Google Apps Script**. 
- Ensure your `GOOGLE_SCRIPT_URL` is set in your hosting environment variables (`.env`).
- Submissions will be sent directly to your configured Google Sheet/Email.

---

**Sonu Digital Vision** is now a living, breathing portfolio. Enjoy your new digital flagship!
