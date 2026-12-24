import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import WhatsAppBanner from '../../components/WhatsAppBanner';
import Sidebar from '../../components/Sidebar';
import ProjectRoadmap from '../../components/ProjectRoadmap';
import SeatProgress from '../../components/SeatProgress';
import { posts } from './posts';

const PageWrapper = styled.div`
  background: #f9f8f6;
  min-height: 100vh;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #1e2a4a 0%, #2c3e6b 60%, #1e2a4a 100%);
  padding: 130px 24px 60px;
`;

const HeaderTitle = styled.h1`
  color: #fff;
  font-size: 2.5rem;
  font-weight: 800;
  max-width: 1100px;
  margin: 0 auto 12px;
  font-family: 'Poppins', sans-serif;
  letter-spacing: -0.02em;

  @media screen and (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const Breadcrumb = styled.div`
  max-width: 1100px;
  margin: 0 auto 20px;

  a {
    color: rgba(255, 255, 255, 0.55);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: #fff;
    }
  }

  span {
    color: rgba(255, 255, 255, 0.3);
    font-size: 0.85rem;
    margin: 0 8px;
  }
`;

const Feed = styled.div`
  max-width: 780px;
  margin: 0 auto;
  padding: 56px 24px;
`;

const HeroImage = styled.img`
  width: 100%;
  border-radius: 16px;
  display: block;
  margin-bottom: 40px;
  box-shadow: 0 12px 40px rgba(30, 42, 74, 0.1);
`;

const PostCard = styled.article`
  scroll-margin-top: 104px;
  background: #fff;
  border-radius: 16px;
  padding: 40px 36px;
  margin-bottom: 28px;
  box-shadow: 0 2px 12px rgba(30, 42, 74, 0.05);
  transition: box-shadow 0.25s ease;

  &:hover {
    box-shadow: 0 8px 30px rgba(30, 42, 74, 0.08);
  }

  @media screen and (max-width: 768px) {
    padding: 28px 20px;
  }
`;

const PostDate = styled.p`
  color: #c8963e;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 12px;
`;

const PostTitle = styled.h2`
  color: #1e2a4a;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 16px;
  font-family: 'Poppins', sans-serif;

  @media screen and (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const PostExcerpt = styled.p`
  color: #64748b;
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: 20px;
`;

const PostBody = styled.div`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.9;
  white-space: pre-wrap;

  strong {
    color: #1e2a4a;
    font-weight: 600;
  }

  a {
    color: #c8963e;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ToggleButton = styled.button`
  background: none;
  border: 1.5px solid #c8963e;
  color: #c8963e;
  padding: 8px 22px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: #c8963e;
    color: #fff;
  }
`;

const PostImage = styled.img`
  width: 100%;
  border-radius: 12px;
  display: block;
  margin: 24px 0 0;
`;

const ImageCaption = styled.p`
  color: #94a3b8;
  font-size: 0.78rem;
  text-align: center;
  margin: 8px 0 24px;
`;

const SectionHeading = styled.h3`
  margin: 12px 0 0;
  white-space: normal;
`;

const SectionToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: none;
  border: none;
  border-bottom: 2px solid #c8963e;
  padding: 0 4px 10px 0;
  color: #1e2a4a;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.4;
  font-family: 'Poppins', sans-serif;
  text-align: left;
  cursor: pointer;

  &::after {
    content: '';
    flex-shrink: 0;
    width: 9px;
    height: 9px;
    margin: 0 6px 0 16px;
    border: solid #c8963e;
    border-width: 0 2.5px 2.5px 0;
    transform: ${({ isOpen }) => (isOpen ? 'translateY(3px) rotate(225deg)' : 'translateY(-2px) rotate(45deg)')};
    transition: transform 0.2s ease-in-out;
  }

  &:hover {
    color: #c8963e;
  }
`;

const formatBody = (text) => {
  return text.split(/(\*\*[^*]+\*\*|\[IMAGE:[^\]]+\]|\[ROADMAP\]|\[SEATS:\d+\|\d+\]|\[LINK:[^\]]+\])/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('[IMAGE:')) {
      const inner = part.slice(7, -1);
      const [src, alt, caption] = inner.split('|');
      return (
        <React.Fragment key={i}>
          <PostImage src={src} alt={alt || ''} />
          {caption && <ImageCaption>{caption}</ImageCaption>}
        </React.Fragment>
      );
    }
    if (part.startsWith('[LINK:')) {
      const [label, url] = part.slice(6, -1).split('|');
      return url.startsWith('/') ? (
        <Link key={i} to={url}>{label}</Link>
      ) : (
        <a key={i} href={url}>{label}</a>
      );
    }
    if (part.startsWith('[SEATS:')) {
      const [filled, total] = part.slice(7, -1).split('|').map(Number);
      return <SeatProgress key={i} filled={filled} total={total} />;
    }
    if (part === '[ROADMAP]') {
      return <ProjectRoadmap key={i} />;
    }
    return part;
  });
};

const PostSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <SectionHeading>
        <SectionToggle type='button' isOpen={isOpen} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {title}
        </SectionToggle>
      </SectionHeading>
      <div hidden={!isOpen}>{children}</div>
    </>
  );
};

// Splits out [SECTION:Title]...[/SECTION] blocks, which render as collapsible sections.
const renderBody = (text) => {
  return text.split(/(\[SECTION:[^\]]+\][\s\S]*?\[\/SECTION\])/).map((part, i) => {
    const match = part.match(/^\[SECTION:([^\]]+)\]([\s\S]*)\[\/SECTION\]$/);
    if (match) {
      return (
        <PostSection key={i} title={match[1]}>
          {formatBody(match[2])}
        </PostSection>
      );
    }
    return <React.Fragment key={i}>{formatBody(part)}</React.Fragment>;
  });
};

// A post opens and scrolls into view when the URL hash matches its slug,
// e.g. /expansion/updates#may-2026
const PostEntry = ({ post, isLinked, heroLoaded }) => {
  const [expanded, setExpanded] = useState(isLinked);
  const cardRef = useRef(null);

  useEffect(() => {
    if (isLinked) {
      setExpanded(true);
    }
  }, [isLinked]);

  // Runs again once the hero image has loaded, because it pushes the posts down.
  useEffect(() => {
    if (isLinked && cardRef.current) {
      cardRef.current.scrollIntoView();
    }
  }, [isLinked, heroLoaded]);

  return (
    <PostCard id={post.slug} ref={cardRef}>
      <PostDate>{post.date}</PostDate>
      <PostTitle>{post.title}</PostTitle>
      <PostExcerpt>{post.excerpt}</PostExcerpt>
      {expanded && <PostBody>{renderBody(post.body)}</PostBody>}
      <ToggleButton onClick={() => setExpanded(!expanded)} style={{ marginTop: expanded ? '24px' : '0' }}>
        {expanded ? 'Show less' : 'Read full update'}
      </ToggleButton>
    </PostCard>
  );
};

const UpdatesPage = ({ items = posts }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const linkedSlug = useLocation().hash.slice(1).toLowerCase();
  const toggleHandler = () => setIsOpen(!isOpen);

  return (
    <PageWrapper>
      <Sidebar isOpen={isOpen} toggleState={toggleHandler} />
      <Navbar toggleState={toggleHandler} />
      <Header>
        <Breadcrumb>
          <Link to='/expansion'>Expansion</Link>
          <span>/</span>
          <Link to='/expansion/updates'>Updates</Link>
        </Breadcrumb>
        <HeaderTitle>Project Updates</HeaderTitle>
      </Header>
      <Feed>
        <HeroImage
          src='/images/church_and_building_street_view.png'
          alt='Armenian Church and Community Center street view'
          onLoad={() => setHeroLoaded(true)}
        />
        {items.map((post) => (
          <PostEntry
            key={post.id}
            post={post}
            isLinked={post.slug === linkedSlug}
            heroLoaded={heroLoaded}
          />
        ))}
      </Feed>
      <WhatsAppBanner />
    </PageWrapper>
  );
};

export default UpdatesPage;
