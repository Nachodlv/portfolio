import {Technologies} from '../technologies';
import {ProjectMedia} from '../project-media';
import {Project, ProjectDetails} from '../project';

const projectExtractionShooter = new Project(
  'extraction-shooter',
  'Extraction Shooter',
  ProjectMedia.newTextMedia('AAA Extraction Shooter'),
  [Technologies.UnrealEngine, Technologies.Cpp],
  [
  ], [
    'An unannounced AAA multiplayer extraction shooter, made with Unreal Engine 5.',
    'I worked on it at Saber Latam, where I was the lead of the AI team.'
  ], {
    startDate: new Date(2021, 7),
    finishDate: new Date(2024, 1),
  },
  undefined,
  [
    ProjectDetails.constructResponsibilitiesDetails(
      [
        'Led the AI team',
        'Built squad behaviour, including flanking and cover',
        'Built combat positioning with EQS, plus runtime debugging tools',
        'Extended AI perception with smell and shared team senses',
        'Added AI factions, so enemies can fight each other as well as the player',
        'Improved navigation, including jump links, and integrated Smart Objects',
        'Optimised AI for a large open world'
      ]
    )
  ]);

export {projectExtractionShooter};
