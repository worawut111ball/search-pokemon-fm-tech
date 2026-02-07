# 🎮 Search Pokemon FM Tech

โปรเจค Pokemon Search Application สร้างด้วย Next.js 16, React 19 และ GraphQL

## 🛠️ Tech Stack

| หมวด      | เทคโนโลยี                    |
| --------- | ---------------------------- |
| Framework | Next.js 16.1.6 (App Router)  |
| Language  | TypeScript                   |
| UI        | React 19.2.3                 |
| GraphQL   | Apollo Client 4.x            |
| Styling   | Tailwind CSS 4               |
| Testing   | Jest + React Testing Library |

## 📁 โครงสร้างโปรเจค

```
src/
├── app/
│   ├── layout.tsx          # Root layout + ApolloProvider
│   ├── page.tsx             # หน้าหลัก (Search)
│   ├── not-found.tsx        # 404 page
│   └── pokemon/[name]/
│       └── page.tsx         # หน้าแสดงผล Pokemon
├── components/
│   ├── SearchInput.tsx      # ค้นหา + Recent searches
│   ├── PokemonResult.tsx    # แสดงข้อมูล Pokemon
│   ├── PokemonAttacks.tsx   # Fast & Special Attacks
│   ├── PokemonEvolutions.tsx # Evolution chain (clickable)
│   ├── NotFound.tsx         # Not found state
│   └── Loading.tsx          # Loading skeletons
└── lib/
    ├── apollo-client.ts     # Apollo Client setup
    ├── apollo-provider.tsx  # React Provider
    ├── queries.ts           # GraphQL queries
    └── types.ts             # TypeScript interfaces
```

## 🚀 การรันโปรเจค

```bash
# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev

# รัน tests
npm test

# Build production
npm run build
```

## ✨ Features

- **🔍 Search** - ค้นหา Pokemon ตามชื่อ
- **📍 URL Routing** - Path params (`/pokemon/[name]`)
- **💾 Recent Searches** - บันทึกใน localStorage
- **🔄 Evolutions** - คลิกเพื่อดู Pokemon อื่น
- **⚔️ Attacks** - แสดง Fast & Special attacks
- **📊 Stats** - แสดง HP, CP, Weaknesses, Resistances

## 🧪 Testing

```bash
# รัน Jest tests
npm test

# Tests ที่ผ่าน:
# ✓ Bulbasaur → Grass type
# ✓ Charmander → Fire type
# ✓ Squirtle → Water type
```

## 📦 Deployment

1. Push to GitHub repository
2. Connect to Vercel
3. Deploy automatically
4. Test in Incognito mode

## 📚 Data Source

[Pokemon GraphQL API](https://graphql-pokemon2.vercel.app)

---

Built with ❤️ for FM Tech Test
