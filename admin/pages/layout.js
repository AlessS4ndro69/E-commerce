

export default function MainLayout({ children, currentUser }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
        
      </body>
    </html>
  )
}