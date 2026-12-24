import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchProjects } from './projectsSlice';
import { selectProjectsStatus } from './projectsSelectors';

/*
 * Any page that needs project data calls this. It starts the fetch only if
 * nothing has been requested yet; the thunk's `condition` also stops duplicates.
 * Returns the request status so the page can show loading / error states.
 */
const useLoadProjects = () => {
    const dispatch = useAppDispatch();
    const status = useAppSelector(selectProjectsStatus);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProjects());
        }
    }, [status, dispatch]);

    return status;
};

export default useLoadProjects;
