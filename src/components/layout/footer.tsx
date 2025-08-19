import React from 'react';

export function Footer() {
  return (
    <footer className="py-6 border-t">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Bank OCBC NISP. All Rights Reserved.</p>
        <p className="text-sm mt-2">
            Bank OCBC NISP is licensed and supervised by the Financial Services Authority (OJK) and is a member of the deposit insurance program of the Indonesia Deposit Insurance Corporation (LPS).
        </p>
      </div>
    </footer>
  );
}
