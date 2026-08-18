import './App.css';

// 1. REUSABLE LINK TEMPLATE CONFIGURATION
// You can freely edit text, paste new destination links, or swap icon pathways right here.
const SOCIAL_LINKS = [
  {
    name: "X",
    url: "https://x.com/BlueMyulee",
    // Raw customizable path coordinates for the icon
    iconPath: (
      <>
        <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path>
      </>
    )
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/seungju-lee-4a2b60385/",
    iconPath: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </>
    )
  },
  {
    name: "Github",
    url: "https://github.com/BlueMyulee",
    iconPath: (
      <>
        <path transform="scale(0.5)" d="M24,2.5a21.5,21.5,0,0,0-6.8,41.9c1.08.2,1.47-.46,1.47-1s0-1.86,0-3.65c-6,1.3-7.24-2.88-7.24-2.88A5.7,5.7,0,0,0,9,33.68c-1.95-1.33.15-1.31.15-1.31a4.52,4.52,0,0,1,3.29,2.22c1.92,3.29,5,2.34,6.26,1.79a4.61,4.61,0,0,1,1.37-2.88c-4.78-.54-9.8-2.38-9.8-10.62a8.29,8.29,0,0,1,2.22-5.77,7.68,7.68,0,0,1,.21-5.69s1.8-.58,5.91,2.2a20.46,20.46,0,0,1,10.76,0c4.11-2.78,5.91-2.2,5.91-2.2a7.74,7.74,0,0,1,.21,5.69,8.28,8.28,0,0,1,2.21,5.77c0,8.26-5,10.07-9.81,10.61a5.12,5.12,0,0,1,1.46,4c0,2.87,0,5.19,0,5.9s.39,1.24,1.48,1A21.5,21.5,0,0,0,24,2.5"></path>

      </>
    )
  }
];

const Contact = () => {
  return (
    <div className="contact-view-container">
      
      {/* Centered Minimal Header Block */}
      <header className="contact-hero-header">
        <br/><br/><br/><br/><br/><br/>
        <h1 className="contact-title-main">Contact</h1>
        <p className="contact-subtitle-faint">bumblesam2.0@gmail.com</p>
        
        {/* Reusable Clickable Social Link Segment Row */}
        <div className="contact-social-row">
          {SOCIAL_LINKS.map((link, index) => (
            <a 
              key={index}
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-badge-item"
            >
              <svg 
                className="social-icon" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {link.iconPath}
              </svg>
              <span>{link.name}</span>
            </a>
          ))}
        </div>
      </header>

    </div>
  );
};

export default Contact;