package com.notes.notesBackend.Service;

import com.notes.notesBackend.Entity.Notes;
import com.notes.notesBackend.Repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotesService {
    //constructor injection
    private final NoteRepository noteRepository;
    public NotesService(NoteRepository noteRepository){
        this.noteRepository=noteRepository;
    }
    public Notes saveNote(Notes note){
        return noteRepository.save(note);
    }
    public List<Notes> getAllNotes(){
        return noteRepository.findAll();
    }
    public Notes getNoteById(Long id){
        return noteRepository.findById(id).orElse(null);
    }
    public Notes updateNote(Long id,Notes updatednote){
        Notes existingNote=noteRepository.findById(id).orElse(null);
        if(existingNote!=null){
            existingNote.setTitle(updatednote.getTitle());
            existingNote.setContent(updatednote.getContent());
            return noteRepository.save(existingNote);
        }
        return null;
    }
    public void deleteNote(Long id){
        noteRepository.deleteById(id);
    }

}
