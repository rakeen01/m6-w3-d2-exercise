import { BrowserRouter, Routes, Route, Link, Outlet, useParams } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '0.75rem' }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/posts">Blog</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts" element={<BlogLayout />}>
          <Route index element={<PostList />} />
          <Route path=":slug" element={<PostDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <div>
      <h2>Home View</h2>
      <p>Welcome to the home page</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About View</h2>
      <p>Rakeen builds practical web apps with clean, focused UI.</p>
    </div>
  );
}

const postCatalog = {
  1: {
    title: 'Rakeen Intro',
    content: 'Rakeen enjoys building simple React projects that stay easy to use.'
  },
  2: {
    title: 'Rakeen Update',
    content: 'Rakeen is refining routing and component structure one exercise at a time.'
  }
};

function BlogLayout() {
  return (
    <div>
      <h2>Blog Posts</h2>
      <Outlet />
    </div>
  );
}

function PostDetails() {
  const { slug } = useParams();
  const activePost = postCatalog[slug];

  if (!activePost) {
    return <p>Post not found.</p>;
  }

  return (
    <div>
      <h2>{activePost.title}</h2>
      <p>{activePost.content}</p>
    </div>
  );
}

function PostList() {
  return (
    <ul>
      {Object.entries(postCatalog).map(([postId, postInfo]) => (
        <li key={postId}>
          <Link to={`/posts/${postId}`}>{postInfo.title}</Link>
        </li>
      ))}
    </ul>
  );
}

export default App;
