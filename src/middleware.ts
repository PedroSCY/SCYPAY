import { NextRequest, NextResponse } from "next/server"
import { PATH_FINANCAS, PATH_LANDING } from "./data/constants/Rotas"

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('UserAuth')?.value
  const {pathname} = request.nextUrl
  
  if(token && pathname === PATH_LANDING) {
    return NextResponse.redirect(new URL(PATH_FINANCAS, request.url))
  }
  
  if(!token && pathname !== PATH_LANDING) {
    return NextResponse.redirect(new URL(PATH_LANDING, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/",
    "/financas/:path*",
    "/thema/:path*",
    "/usuario/:path*"
  ]
}