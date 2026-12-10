import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isLoggedInKey } from './app/constants'

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    const protectedRoutes=['/product','/cart']
    
   const token=request.cookies.get('token')?.value
   if(!token){
    return NextResponse.redirect(new URL('/login', request.url))
   }
  
//   return NextResponse.redirect(new URL('/home', request.url))
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: '/about/:path*',
}
