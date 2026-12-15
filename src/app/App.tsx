import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ProjectDetail } from './components/ProjectDetail';
import { PhotoDetail } from './components/PhotoDetail';
import { VideoDetail } from './components/VideoDetail';
import { DesignDetail } from './components/DesignDetail';
import { Blog, EventCoverage, EventDetail, MarymountDetail } from './components/Blog';
import { WhyMarymountDetail } from './components/WhyMarymount';
import { SiteFooter } from './components/SiteFooter';
import { useIsMobile } from './components/ui/use-mobile';

export type Page =
  | 'home'
  | 'work'
  | 'video'
  | 'events'
  | 'photography'
  | 'design'
  | 'eventdetail'
  | 'about'
  | 'blog'
  | 'contact'
  | 'project'
  | 'photo'
  | 'videodetail'
  | 'designdetail'
  | 'whymarymount';

type EventReturnPage = 'events' | 'photography' | 'video' | 'work';
type EventProject = 'nick-turkey-trot' | 'marymount-volleyball';

function App() {
  const isMobile = useIsMobile();
  const [page, setPage] = useState<Page>('home');
  const [projectId, setProjectId] = useState<number | null>(null);
  const [photoCollectionId, setPhotoCollectionId] = useState<number | null>(null);
  const [videoCollectionId, setVideoCollectionId] = useState<number | null>(null);
  const [designCollectionId, setDesignCollectionId] = useState<number | null>(null);
  const [workReturnTab, setWorkReturnTab] = useState<'all' | 'video' | 'photo' | 'design'>('all');
  const [eventReturnPage, setEventReturnPage] = useState<EventReturnPage>('events');
  const [eventProject, setEventProject] = useState<EventProject>('nick-turkey-trot');

  const navigate = (p: Page, id?: number, fromBack = false) => {
    window.scrollTo(0, 0);
    setPage(p);
    if (id !== undefined) {
      if (p === 'project') setProjectId(id);
      if (p === 'photo') { setPhotoCollectionId(id); setWorkReturnTab('photo'); }
      if (p === 'videodetail') { setVideoCollectionId(id); setWorkReturnTab('video'); }
      if (p === 'designdetail') { setDesignCollectionId(id); setWorkReturnTab('design'); }
    }
    if (p === 'work' && !fromBack) setWorkReturnTab('all');
  };

  const openEventDetail = (
    returnPage: EventReturnPage,
    project: EventProject = 'nick-turkey-trot',
  ) => {
    setEventReturnPage(returnPage);
    setEventProject(project);
    navigate('eventdetail');
  };

  const openVolleyballDetail = (returnPage: EventReturnPage) =>
    openEventDetail(returnPage, 'marymount-volleyball');

  useEffect(() => {
    document.title = page === 'events' || page === 'eventdetail'
      ? 'Event Coverage'
      : page === 'whymarymount'
        ? 'Why.Marymount'
        : 'Owen Pickett';
  }, [page]);

  const eventBackLabel =
    eventReturnPage === 'photography' ||
    (eventReturnPage === 'work' && workReturnTab === 'photo')
      ? 'Photos'
      : eventReturnPage === 'video' ||
          (eventReturnPage === 'work' && workReturnTab === 'video')
        ? 'Video'
        : 'Event Coverage';

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navigation currentPage={page} onNavigate={navigate} />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={page === 'project' ? `project-${projectId}` : page === 'photo' ? `photo-${photoCollectionId}` : page === 'videodetail' ? `video-${videoCollectionId}` : page === 'designdetail' ? `design-${designCollectionId}` : page}
          initial={isMobile ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={isMobile ? undefined : { opacity: 0 }}
          transition={isMobile ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen"
        >
          {page === 'home'        && <Hero />}
          {page === 'work'        && <Work onNavigateProject={(id) => navigate('project', id)} onNavigatePhoto={(id) => navigate('photo', id)} onNavigateVideo={(id) => navigate('videodetail', id)} onNavigateDesign={(id) => navigate('designdetail', id)} onNavigateEvent={() => openEventDetail('work')} onNavigateVolleyball={() => openVolleyballDetail('work')} initialCategory={workReturnTab} />}
          {page === 'video'       && <Work initialCategory="video" onNavigateEvent={() => openEventDetail('video')} onNavigateVolleyball={() => openVolleyballDetail('video')} onNavigateWhyMarymount={() => navigate('whymarymount')} />}
          {page === 'events'      && <EventCoverage onNavigateEvent={() => openEventDetail('events')} onNavigateVolleyball={() => openVolleyballDetail('events')} />}
          {page === 'eventdetail' && (eventProject === 'marymount-volleyball' ? <MarymountDetail onBack={() => navigate(eventReturnPage, undefined, eventReturnPage === 'work')} backLabel={eventBackLabel} /> : <EventDetail onBack={() => navigate(eventReturnPage, undefined, eventReturnPage === 'work')} backLabel={eventBackLabel} />)}
          {page === 'whymarymount' && <WhyMarymountDetail onBack={() => navigate('video')} />}
          {page === 'photography' && <Work initialCategory="photo" onNavigateEvent={() => openEventDetail('photography')} onNavigateVolleyball={() => openVolleyballDetail('photography')} />}
          {page === 'design'      && <Work initialCategory="design" />}
          {page === 'about'       && <About />}
          {page === 'blog'        && <Blog />}
          {page === 'contact'     && <Contact />}
          {page === 'project'     && <ProjectDetail projectId={projectId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'photo'       && <PhotoDetail collectionId={photoCollectionId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'videodetail'  && <VideoDetail collectionId={videoCollectionId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'designdetail' && <DesignDetail collectionId={designCollectionId} onBack={() => navigate('work', undefined, true)} />}
        </motion.div>
      </AnimatePresence>
      {page !== 'home' && <SiteFooter onNavigate={navigate} />}
    </div>
  );
}

export default App;
