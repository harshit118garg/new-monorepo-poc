# mono-repo POC setup

### set up host

`
npm create vite@latest root-app
`

### set up shared

`
npm create vite@latest shared
`

### install `@originjs/vite-plugin-federation` in root-app and shared

`
npm install -D @originjs/vite-plugin-federation
`

### now create package.json in core folder and provide workspaces

`
{
  "private": true,
  "name": "mono-repo-poc",
  "version": "1.0.0",
  "workspaces": [
    "./root-app",
    "./shared"
  ]
}
`

### do core node-modules installation

`
npm install
`