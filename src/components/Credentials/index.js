import React from 'react'
import styled from 'styled-components'
import { certifications, languages } from '../../data/constants'

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  width: 100%;
  box-sizing: border-box;
  padding: 0px 16px 80px 16px;
  position: relative;
  z-index: 1;
  @media (max-width: 960px) {
    padding-top: 40px;
  }
`

const Card = styled.section`
  width: 100%;
  max-width: 500px;
  box-sizing: border-box;
  background: ${({ theme }) => theme.card};
  border: 0.1px solid #854CE6;
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  border-radius: 16px;
  padding: 24px 32px;
`

const Title = styled.h2`
  font-size: 28px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    font-size: 24px;
  }
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
  & + & {
    border-top: 1px solid ${({ theme }) => theme.text_secondary + 30};
  }
  @media (max-width: 768px) {
    font-size: 14px;
  }
`

const Detail = styled.span`
  color: ${({ theme }) => theme.text_secondary};
`

const Credentials = () => (
  <Container id="certifications">
    <Card>
      <Title>Certifications</Title>
      {certifications.map((c) => (
        <Row key={c.name}><span>{c.name}</span><Detail>{c.issuer}</Detail></Row>
      ))}
    </Card>
    <Card>
      <Title>Languages</Title>
      {languages.map((l) => (
        <Row key={l.name}><span>{l.name}</span><Detail>{l.level}</Detail></Row>
      ))}
    </Card>
  </Container>
)

export default Credentials
