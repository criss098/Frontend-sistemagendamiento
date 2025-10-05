declare module '*.tsx' {
  import React from 'react';
  const content: React.FC<any>;
  export default content;
}

declare namespace JSX {
  interface IntrinsicElements {
    'md-filled-button': any;
    'md-filled-text-field': any;
    'md-icon': any;
  }
}
