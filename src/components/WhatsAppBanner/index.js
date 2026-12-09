import React from 'react';
import styled from 'styled-components';
import { FaWhatsapp } from 'react-icons/fa';

export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/Bz0B5HxJd0VGpdpbCwosR0';

const Wrapper = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 24px 64px;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(30, 42, 74, 0.05);
  border-left: 4px solid #25d366;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media screen and (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`;

const Title = styled.h2`
  color: #1e2a4a;
  font-size: 1.3rem;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  margin: 0 0 6px;
`;

const Text = styled.p`
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
`;

const JoinButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  background: #25d366;
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 12px 22px;
  border-radius: 50px;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s;

  &:hover {
    background: #1ebe5a;
  }

  svg {
    font-size: 1.3rem;
  }
`;

const WhatsAppBanner = () => (
  <Wrapper>
    <Card>
      <div>
        <Title>Join for project updates</Title>
        <Text>
          Follow the expansion project on WhatsApp for news, milestones and
          event announcements.
        </Text>
      </div>
      <JoinButton
        href={WHATSAPP_GROUP_URL}
        target='_blank'
        rel='noopener noreferrer'
      >
        <FaWhatsapp aria-hidden='true' />
        Join on WhatsApp
      </JoinButton>
    </Card>
  </Wrapper>
);

export default WhatsAppBanner;
