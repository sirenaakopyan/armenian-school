import React from 'react';
import styled from 'styled-components';

const Figure = styled.figure`
  margin: 24px 0;
  padding: 28px 24px 22px;
  background: #f9f8f6;
  border: 1px solid #ece8df;
  border-radius: 12px;
  white-space: normal;
  line-height: 1.35;

  @media screen and (max-width: 768px) {
    padding: 22px 18px;
  }
`;

const Track = styled.div`
  display: flex;
  align-items: stretch;

  @media screen and (max-width: 768px) {
    flex-direction: column;
  }
`;

const Phase = styled.div`
  display: flex;
  flex-direction: column;
  flex: ${({ grow }) => grow} 1 0;
  min-width: 0;
`;

const PhaseLabel = styled.p`
  color: #64748b;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  height: 30px;
  margin: 0;
  text-align: ${({ end }) => (end ? 'right' : 'left')};

  @media screen and (max-width: 768px) {
    height: auto;
    margin-bottom: 10px;
    text-align: left;
  }
`;

const Stages = styled.div`
  display: flex;
  flex: 1;
  gap: 6px;

  @media screen and (max-width: 768px) {
    flex-direction: column;
  }
`;

const Parallel = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1.3 1 0;
  gap: 6px;
  min-width: 0;

  > div {
    flex: 1 0 auto;
  }
`;

const palette = {
  done: { background: '#1e2a4a', color: '#fff' },
  next: { background: '#c8963e', color: '#1e2a4a' },
  later: { background: '#dfe3ea', color: '#1e2a4a' },
};

const Stage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 0;
  min-width: 0;
  min-height: 56px;
  padding: 10px 6px;
  border-radius: 8px;
  background: ${({ status }) => palette[status].background};
  color: ${({ status }) => palette[status].color};
  font-size: ${({ status }) => (status === 'done' ? '0.74rem' : '0.95rem')};
  font-weight: 600;
  text-align: center;

  @media screen and (max-width: 768px) {
    flex: none;
    min-height: 48px;
    padding: 10px 14px;
    font-size: 0.9rem;
  }
`;

const Marker = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 18px;
  flex-shrink: 0;

  span {
    background: #b3261e;
    color: #fff;
    font-size: 0.74rem;
    font-weight: 700;
    line-height: 22px;
    height: 22px;
    padding: 0 10px;
    border-radius: 11px;
    white-space: nowrap;
  }

  &::after {
    content: '';
    width: 2px;
    flex: 1;
    background: #b3261e;
  }

  @media screen and (max-width: 768px) {
    flex-direction: row;
    width: 100%;
    margin: 14px 0;

    &::after {
      width: auto;
      height: 2px;
    }
  }
`;

const Duration = styled.div`
  position: relative;
  margin-top: 14px;
  height: 20px;
  text-align: center;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 5px;
    height: 9px;
    border: solid #1e2a4a;
    border-width: 0 2px;
    background: linear-gradient(#1e2a4a, #1e2a4a) center / 100% 2px no-repeat;
  }

  span {
    position: relative;
    display: inline-block;
    padding: 0 12px;
    background: #f9f8f6;
    color: #1e2a4a;
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 20px;
  }
`;

const Spacer = styled.div`
  height: 34px;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Caption = styled.figcaption`
  color: #64748b;
  font-size: 0.78rem;
  text-align: center;
  margin-top: 16px;
`;

const ProjectRoadmap = () => {
  return (
    <Figure>
      <Track>
        <Phase grow={1}>
          <PhaseLabel>Completed</PhaseLabel>
          <Stages>
            <Stage status='done'>Community Alignment</Stage>
            <Stage status='done'>Form a Construction Committee</Stage>
            <Parallel>
              <Stage status='done'>Preliminary Design and City Administrative Approval</Stage>
              <Stage status='done'>Form a Fundraising Committee</Stage>
            </Parallel>
          </Stages>
          <Spacer />
        </Phase>
        <Marker>
          <span>We are here</span>
        </Marker>
        <Phase grow={1.05}>
          <PhaseLabel end>Ahead</PhaseLabel>
          <Stages>
            <Stage status='next'>Design and Permits</Stage>
            <Stage status='later'>Construction</Stage>
          </Stages>
          <Duration>
            <span>~2 years</span>
          </Duration>
        </Phase>
      </Track>
      <Caption>Project Roadmap — main stages and approximate duration (not to scale)</Caption>
    </Figure>
  );
};

export default ProjectRoadmap;
