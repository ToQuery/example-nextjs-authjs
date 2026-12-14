在 Next.js 中使用 Auth.js（原 `next-auth`）时，`next-auth/react` 提供了一系列客户端方法（Hooks 和函数），用于处理用户身份验证、会话管理和提供程序配置。以下是常用的方法及其用途：

---

### 1. **`useSession()`**
- **用途**：在 React 组件中获取当前用户的会话信息。
- **返回值**：
    - `data`: 会话数据（如用户信息、过期时间等）。
    - `status`: 会话状态（`"loading"`、`"authenticated"`、`"unauthenticated"`）。
    - `update`: 手动更新会话的函数。
- **示例**：
  ```jsx
  import { useSession } from 'next-auth/react';

  function Component() {
    const { data: session, status } = useSession();

    if (status === 'loading') return <div>Loading...</div>;
    if (!session) return <div>Not logged in</div>;

    return <div>Logged in as {session.user.name}</div>;
  }
  ```

---

### 2. **`getSession()`**
- **用途**：在非 React 环境（如自定义钩子或工具函数）中异步获取会话。
- **返回值**：Promise，解析为会话对象或 `null`。
- **示例**：
  ```javascript
  import { getSession } from 'next-auth/react';

  async function fetchData() {
    const session = await getSession();
    if (session) {
      // 用户已登录
    }
  }
  ```

---

### 3. **`signIn()`**
- **用途**：触发登录流程，可指定身份提供程序（如 Google、GitHub）。
- **参数**：
    - `provider`: 提供程序 ID（如 `"google"`）。
    - `options`: 重定向 URL、回调参数等。
- **示例**：
  ```jsx
  import { signIn } from 'next-auth/react';

  function LoginButton() {
    return (
      <button onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>
        Sign in with Google
      </button>
    );
  }
  ```

---

### 4. **`signOut()`**
- **用途**：注销当前用户并清除会话。
- **参数**：
    - `options`: 重定向 URL 等。
- **示例**：
  ```jsx
  import { signOut } from 'next-auth/react';

  function LogoutButton() {
    return (
      <button onClick={() => signOut({ callbackUrl: '/' })}>
        Sign Out
      </button>
    );
  }
  ```

---

### 5. **`getProviders()`**
- **用途**：获取已配置的身份提供程序列表（如 Google、GitHub）。
- **返回值**：Promise，解析为提供程序对象。
- **示例**：
  ```javascript
  import { getProviders } from 'next-auth/react';

  async function getAuthProviders() {
    const providers = await getProviders();
    console.log(providers); // { google: { id: 'google', name: 'Google', ... }, ... }
  }
  ```

---

### 6. **`SessionProvider`**
- **用途**：包裹应用以提供会话上下文，确保 `useSession` 正常工作。
- **示例**：
  ```jsx
  import { SessionProvider } from 'next-auth/react';

  function App({ Component, pageProps }) {
    return (
      <SessionProvider session={pageProps.session}>
        <Component {...pageProps} />
      </SessionProvider>
    );
  }
  ```

---

### 7. **`useSession` 的扩展用法**
- **自动刷新会话**：通过 `refetchInterval` 定期检查会话状态。
  ```jsx
  const { data: session } = useSession({
    required: true,
    refetchInterval: 60 * 60, // 每小时刷新一次（单位：秒）
  });
  ```


---

### 总结
- **客户端**：`useSession`, `signIn`, `signOut`, `getProviders`, `SessionProvider`。
- **核心功能**：会话管理、登录/注销、提供程序配置。

如需更高级的用法（如自定义登录页面、JWT 回调等），可参考 [Auth.js 官方文档](https://authjs.dev)。
