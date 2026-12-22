import React from 'react'
import { useState } from 'react'
import { Container, Wrapper, Title, Desc, CardContainer, ToggleButtonGroup, ToggleButton, Divider } from './ProjectsStyle'
import ProjectCard from '../Cards/ProjectCards'
import { projects } from '../../data/constants'


const filters = [['all', 'ALL'], ['data', 'DATA'], ['web app', 'WEB APPS'], ['wordpress', 'WORDPRESS']]

const Projects = ({openModal,setOpenModal}) => {
  const [toggle, setToggle] = useState('all');
  return (
    <Container id="projects">
      <Wrapper>
        <Title>Projects</Title>
        <Desc>
          Data analysis and machine learning first, followed by web apps and online stores.
        </Desc>
        <ToggleButtonGroup >
          {filters.map(([value, label], i) => (
            <React.Fragment key={value}>
              {i > 0 && <Divider />}
              <ToggleButton active={toggle === value} value={value} onClick={() => setToggle(value)}>{label}</ToggleButton>
            </React.Fragment>
          ))}
        </ToggleButtonGroup>
        <CardContainer>
          {toggle === 'all' && projects
            .map((project) => (
              <ProjectCard project={project} openModal={openModal} setOpenModal={setOpenModal}/>
            ))}
          {projects
            .filter((item) => item.category == toggle)
            .map((project) => (
              <ProjectCard project={project} openModal={openModal} setOpenModal={setOpenModal}/>
            ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Projects