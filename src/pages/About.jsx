import React from 'react';
import LegalLayout from './LegalLayout';

export default function About(){
  return <LegalLayout title="About Aurum PDF Toolkit" updated="August 24, 2026">
    <p>Aurum PDF Toolkit is a browser-based document utility platform created as a Growviaa project. It brings common PDF tasks into one focused workspace so users can work with documents without installing desktop software for everyday jobs.</p>
    <h2>What we provide</h2>
    <p>The platform offers tools for tasks such as merging, splitting, converting, organizing, protecting, signing, watermarking, rotating, cropping and numbering PDF documents.</p>
    <h2>Designed for practical document work</h2>
    <p>Our goal is to keep document workflows simple, fast and accessible across modern desktop and mobile browsers. Tool availability and conversion behavior can vary by document type and browser.</p>
    <h2>Our approach to files</h2>
    <p>Where a tool processes files in the browser, the selected document is handled locally by the web application. Some features may use third-party browser libraries delivered through content delivery networks. Users should avoid uploading confidential documents to any service unless they are comfortable with the applicable processing environment.</p>
    <h2>Contact</h2>
    <p>For support, feedback, partnerships or service questions, email <a href="mailto:growviaaaurumpdfservice@gmail.com">growviaaaurumpdfservice@gmail.com</a>.</p>
  </LegalLayout>;
}
