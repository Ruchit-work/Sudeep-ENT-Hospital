'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function ScriptLoader() {
  useEffect(() => {
    // Override removeChild to prevent errors when jQuery tries to remove React-managed nodes
    if (typeof window !== 'undefined') {
      const originalRemoveChild = Node.prototype.removeChild;
      (Node.prototype as any).removeChild = function(child: any) {
        try {
          if (this.contains && this.contains(child)) {
            return originalRemoveChild.call(this, child);
          }
          // If child is not in this node, just return it without error
          return child;
        } catch (error: any) {
          // Silently handle errors from jQuery plugins
          if (error?.name !== 'NotFoundError') {
            console.warn('removeChild error prevented:', error);
          }
          return child;
        }
      };

      // Override appendChild to prevent conflicts
      const originalAppendChild = Node.prototype.appendChild;
      (Node.prototype as any).appendChild = function(child: any) {
        try {
          return originalAppendChild.call(this, child);
        } catch (error: any) {
          console.warn('appendChild error prevented:', error);
          return child;
        }
      };

      // Cleanup on unmount
      return () => {
        Node.prototype.removeChild = originalRemoveChild;
        Node.prototype.appendChild = originalAppendChild;
      };
    }
  }, []);

  return (
    <>
      <Script 
        src="/js/jquery-3.5.1.min.js" 
        strategy="beforeInteractive"
        onError={(e) => console.error('jQuery failed to load:', e)}
      />
      <Script 
        src="/js/plugins.js" 
        strategy="afterInteractive"
        onError={(e) => console.error('Plugins failed to load:', e)}
      />
    </>
  );
}

